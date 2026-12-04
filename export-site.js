const fs = require('node:fs');
const path = require('node:path');
const {root, readConfig} = require('./lib/site');

function exportSite({cloudflarePages = false} = {}) {
  require('./build-site')();
  const config = readConfig();
  const destination = path.join(root, 'dist');
  const marker = path.join(destination, '.generated-by-erestuweb');
  if (fs.existsSync(destination) && !fs.existsSync(marker)) {
    throw new Error('dist ya existe sin el marcador de generación; no se sobrescribe.');
  }
  fs.rmSync(destination, {recursive:true, force:true});
  fs.mkdirSync(destination, {recursive:true});
  fs.writeFileSync(marker, 'Salida regenerable de export-site.js.\n');
  for (const file of fs.readdirSync(root).filter(file => file.endsWith('.html'))) {
    fs.copyFileSync(path.join(root, file), path.join(destination, file));
  }
  for (const directory of ['assets', 'guias', 'localidades']) {
    fs.cpSync(path.join(root, directory), path.join(destination, directory), {recursive:true});
  }
  for (const file of ['robots.txt', 'sitemap.xml']) {
    fs.copyFileSync(path.join(root, file), path.join(destination, file));
  }
  // A real 404 prevents static hosts from treating every missing route as a SPA page.
  fs.writeFileSync(path.join(destination, '404.html'), '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>Página no encontrada | Pymes Control</title><link rel="stylesheet" href="/assets/css/venta.css"></head><body><main class="wrap section"><h1>No encontramos esta página</h1><p>Puede que la dirección haya cambiado o ya no exista.</p><a class="button" href="/">Volver al inicio</a></main></body></html>\n');
  if (!config.indexingEnabled) {
    fs.writeFileSync(path.join(destination, '_headers'), '/*\n  X-Robots-Tag: noindex, follow\n');
  }
  if (cloudflarePages) require('./lib/cloudflare-pages')(destination, config);
  console.log('Salida pública en dist/: HTML, recursos y archivos para buscadores; sin fuentes ni documentación interna.');
  return destination;
}

module.exports = exportSite;
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.some(arg => arg !== '--cloudflare-pages')) throw new Error('Única opción admitida: --cloudflare-pages');
  exportSite({cloudflarePages:args.includes('--cloudflare-pages')});
}
