const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const data = (type, content) => `data:${type};base64,${Buffer.from(content).toString('base64')}`;
const fileData = (type, name) => data(type, fs.readFileSync(path.join(root, name)));
const script = content => `<script>${content.replace(/<\/script/gi, '<\\/script')}</script>`;
const modules = Object.fromEntries(['stage', 'deck', 'final-scenes', 'final-content', 'wr', 'logos', 'd-vinyl', 'd-choice', 'd-eco', 'd-release', 'd-extra','d-credits','d-playlist','kit','d-daniela','d-francisco','d-cierre'].map(name => {
  let source = read(`js/${name}.js`).replace(/(from ['"])\.\/([\w-]+)\.js(['"])/g, '$1spotify/$2$3');
  if (name === 'final-scenes') {
    const images = [...source.matchAll(/picture\('([^']+)'/g)].map(([, filename]) => filename);
    const embedded = Object.fromEntries(images.map(filename => [filename, fileData('image/jpeg', 'assets/' + filename)]));
    source = source.replace('/* EMBED_ASSETS */ {}', () => JSON.stringify(embedded));
  }
  if (name === 'deck') {
    source = source.replace(/window.open\('presenter.html'/, "window.open(new URL('?ponente', location.href).href");
  }
  return ['spotify/' + name, data('text/javascript;charset=utf-8', source)];
}));
modules.three = fileData('text/javascript;charset=utf-8', 'vendor/three.module.js');
const css = read('css/style.css') + '\n' + read('css/final.css').replace('../vendor/archivo.woff2',
  fileData('font/woff2', 'vendor/archivo.woff2'));
const presenter = read('presenter.html');
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="css\/style\.css">\r?\n<link rel="stylesheet" href="css\/final\.css">/, () => `<style>${css}</style>`)
  .replace('<script src="vendor/gsap.min.js"></script>', () => script(read('vendor/gsap.min.js')))
  .replace(/<script type="importmap">[\s\S]+?<\/script>/, () => `<script type="importmap">${JSON.stringify({ imports: modules })}</script>`)
  .replace('<script type="module" src="js/deck.js"></script>', () => script(`
    if (new URLSearchParams(location.search).has('ponente')) {
      addEventListener('DOMContentLoaded', () => {
        document.open();
        document.write(${JSON.stringify(presenter)});
        document.close();
      });
    } else {
      import('spotify/deck').catch(error => {
        document.getElementById('deck').textContent = 'No se pudo abrir la presentación en este navegador.';
        console.error(error);
      });
    }
  `));
if (!process.argv[2] || html.includes('href="css/final.css"') || html.includes('src="js/deck.js"')) {
  throw new Error('Indica la ruta de salida y verifica la plantilla.');
}
fs.writeFileSync(process.argv[2], html);
