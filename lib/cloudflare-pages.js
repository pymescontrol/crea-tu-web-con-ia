const fs = require('node:fs');
const path = require('node:path');

// Pages serves HTML at extensionless URLs and redirects requests for *.html.
function cleanUrl(value, config) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(value)) {
    if (!config.baseUrl) return value;
    const base = new URL(config.baseUrl);
    let url;
    try { url = new URL(value, base); } catch { return value; }
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return value;
  }
  if (value.startsWith('#')) return value;
  const [, pathname, suffix] = value.match(/^([^?#]*)(.*)$/s);
  if (!pathname.endsWith('.html')) return value;
  const clean = pathname.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  return (clean || './') + suffix;
}

function prepareCloudflarePages(destination, config) {
  // Regenerate the general pages in the export only, identifying its actual host.
  require('../generate-pages')(config, {destination, hostingProvider:'cloudflare-pages'});
  for (const file of fs.readdirSync(destination, {recursive:true}).filter(file => file.endsWith('.html'))) {
    const full = path.join(destination, file);
    const html = fs.readFileSync(full, 'utf8')
      .replace(/(\bhref=")([^"]*)(")/gi, (_, before, url, after) => before + cleanUrl(url, config) + after)
      .replace(/(<meta property="og:url" content=")([^"]*)(")/gi, (_, before, url, after) => before + cleanUrl(url, config) + after)
      .replace(/(<meta http-equiv="refresh" content="\d+;\s*url=)([^"]*)(")/gi, (_, before, url, after) => before + cleanUrl(url, config) + after);
    fs.writeFileSync(full, html);
  }
  const sitemap = path.join(destination, 'sitemap.xml');
  fs.writeFileSync(sitemap, fs.readFileSync(sitemap, 'utf8').replace(/<loc>([^<]+)<\/loc>/g, (_, url) => `<loc>${cleanUrl(url, config)}</loc>`));
  const rules = [
    'https://:project.pages.dev/*\n  X-Robots-Tag: noindex, follow',
    'https://:version.:project.pages.dev/*\n  X-Robots-Tag: noindex, follow'
  ];
  if (!config.indexingEnabled) rules.unshift('/*\n  X-Robots-Tag: noindex, follow');
  fs.writeFileSync(path.join(destination, '_headers'), rules.join('\n\n') + '\n');
}

module.exports = prepareCloudflarePages;
