#!/bin/zsh
# Exporta la presentación y la copia a la raíz del sitio (enlace limpio: …github.io/spotify-desde-dentro/)
cd "$(dirname "$0")/.." && node tools/export-standalone.cjs ../index.html && cd ../.. && cp entrega-claude/index.html index.html && cp -R entrega-claude/app/. app/ && cp entrega-claude/sw.js sw.js && echo "listo: index.html en la raíz actualizado"
