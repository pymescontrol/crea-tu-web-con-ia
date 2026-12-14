const {test, after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const vm = require('node:vm');
const source = path.resolve(__dirname, '..');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'web-localidades-test-'));
after(() => fs.rmSync(temp, {recursive: true, force: true}));
fs.cpSync(source, temp, {recursive: true, filter: file => !['.git', 'node_modules', 'scratch', 'dist'].includes(path.basename(file))});
const read = file => fs.readFileSync(path.join(temp, file), 'utf8');
const write = (file, contents) => fs.writeFileSync(path.join(temp, file), contents);
const files = () => fs.readdirSync(temp, {recursive: true}).map(file => file.split(path.sep).join('/')).filter(file => file.endsWith('.html') && !file.startsWith('dist/'));
const canonical = html => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const sitemapUrls = () => [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const staging = {baseUrl: '', indexingEnabled: false};
const production = {baseUrl: 'https://example.com/prueba/', indexingEnabled: true};
const localSources = ['content/localidades-centro.json', 'content/localidades-entorno.json'];
const ids = ['riaza', 'segovia', 'aranda-de-duero', 'sepulveda', 'cuellar', 'el-espinar', 'la-granja', 'ayllon', 'pedraza', 'soria'];
const landingFiles = ids.map(id => `localidades/creacion-web-${id}.html`);
const aliases = ['consultoria-vip.html', 'plantilla-nicho.html'];
function build(config, command = 'build-site.js') {
  write('site.config.json', JSON.stringify(config));
  return spawnSync(process.execPath, [command], {cwd: temp, encoding: 'utf8'});
}
function expectBuild(config, command) {
  const result = build(config, command);
  assert.equal(result.status, 0, result.stderr);
}

// These checks cover site behavior and publication safeguards; they do not certify Google's policies.
test('all pages omit the retired ratings and have ten distinct explanatory guides', () => {
  expectBuild(staging);
  for (const file of ['content/testimonios-demo.json', 'lib/testimonios-demo.js']) assert.equal(fs.existsSync(path.join(temp,file)), false, file);
  const guides = JSON.parse(read('content/guias-servicio.json'));
  assert.equal(guides.length,10);
  assert.equal(new Set(guides.map(g=>g.title)).size,10);
  assert.equal(new Set(guides.map(g=>g.description)).size,10);
  for (const g of guides) {
    const file = 'guias/' + g.id + '.html';
    assert.ok(files().includes(file),file);
    assert.ok(read('index.html').includes('href="'+file+'"'),file);
    assert.match(read(file), /class="contents"/);
    assert.ok(g.sections.flatMap(s=>s.paragraphs).join(' ').split(/\s+/).length > 300, file+': needs a useful explanation');
  }
  for (const config of [staging,production]) {
    expectBuild(config);
    for(const file of files()) assert.doesNotMatch(read(file),/data-review-demo|review-card|reviews-title|casos-de-exito|AggregateRating|ratingValue|reviewCount/);
  }
  expectBuild(staging);
});

test('build replaces the old catalogue with ten reachable local pages', () => {
  const {retiredFiles} = require(path.join(temp, 'lib/retiradas'));
  assert.equal(retiredFiles.length, 110);
  assert.equal(new Set(retiredFiles).size, 110);
  assert.equal(retiredFiles.filter(file => file.startsWith('nichos-generados/')).length, 100);
  assert.equal(retiredFiles.filter(file => file.startsWith('sectores/')).length, 10);
  for (const file of retiredFiles) {
    fs.mkdirSync(path.dirname(path.join(temp, file)), {recursive: true});
    write(file, '<p>Retired generated output</p>');
  }
  expectBuild(staging);
  for (const file of retiredFiles) assert.equal(fs.existsSync(path.join(temp, file)), false, file);
  assert.deepEqual(files().filter(file => file.startsWith('localidades/')).sort(), [...landingFiles].sort());
  assert.equal(files().length, 29);
  const titles = [];
  for (const [index, file] of landingFiles.entries()) {
    const html = read(file);
    assert.doesNotMatch(html, /http-equiv="refresh"/);
    assert.match(html, /data-editorial="specific"/);
    assert.ok(html.includes(`contacto.html?pagina=${ids[index]}`), file);
    assert.ok(read('index.html').includes(`href="${file}"`), file);
    assert.match(html, /Ejemplo orientativo/);
    titles.push(html.match(/<title>([^<]+)<\/title>/)?.[1]);
  }
  assert.equal(new Set(titles).size, 10);
  assert.equal(read('docs/inventario-captacion.csv').trim().split('\n').length, 11);
  assert.match(read('consultoria-vip.html'), /url=servicio.html/);
  assert.match(read('plantilla-nicho.html'), /url=index.html#localidades/);
});

test('retirement only removes named former outputs and preserves other files', () => {
  const {retiredFiles, removeRetiredFiles} = require(path.join(temp, 'lib/retiradas'));
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'web-retirement-test-'));
  try {
    const preserved = ['nichos-generados/pagina-personal.html', 'sectores/negocio-propio.html', 'sectores/notas.txt'];
    for (const file of [...retiredFiles, ...preserved]) {
      const full = path.join(fixture, file);
      fs.mkdirSync(path.dirname(full), {recursive: true});
      fs.writeFileSync(full, file);
    }
    assert.deepEqual(removeRetiredFiles(fixture).sort(), [...retiredFiles].sort());
    for (const file of preserved) assert.equal(fs.readFileSync(path.join(fixture, file), 'utf8'), file);
    assert.deepEqual(removeRetiredFiles(fixture), []);
  } finally {
    fs.rmSync(fixture, {recursive: true, force: true});
  }
});

test('each local page provides a usable preparation download and its cited sources', () => {
  const worksheets = new Set();
  for (const [index, file] of landingFiles.entries()) {
    const html = read(file);
    const download = html.match(/href="data:text\/plain;charset=utf-8,([^"]+)" download="([^"]+)"/);
    assert.ok(download, `${file}: missing download`);
    assert.equal(download[2], `preparar-web-${ids[index]}.txt`);
    const content = decodeURIComponent(download[1].replaceAll('&amp;', '&'));
    assert.ok(content.includes('Mi respuesta:'), file);
    assert.ok(content.includes('FUENTES DE CONTEXTO LOCAL'), file);
    assert.doesNotMatch(content, /\[object Object\]|undefined/);
    const heading = html.match(/<h1>([^<]+)<\/h1>/)?.[1];
    assert.ok(heading, file);
    const firstLine = content.split('\n')[0];
    const city = firstLine.slice(firstLine.lastIndexOf(' en ') + 4);
    assert.ok(heading.includes(city), `${file}: wrong locality in download`);
    for (const url of content.match(/https:\/\/\S+/g) || []) {
      assert.ok(html.includes(`href="${url}"`), `${file}: source missing from page`);
    }
    worksheets.add(content);
  }
  assert.equal(worksheets.size, 10);
});

test('prelaunch has noindex and all links, assets, fragments and scripts resolve', () => {
  const legal = JSON.parse(read('content/legal.json'));
  assert.ok(read('aviso-legal.html').includes(legal.holderName));
  assert.ok(read('aviso-legal.html').includes(legal.taxId));
  for (const file of files().filter(file => file !== 'aviso-legal.html')) {
    assert.ok(!read(file).includes(legal.taxId), `${file}: tax ID should only appear in the legal notice`);
    if (!aliases.includes(file)) assert.match(read(file), /href="(?:\.\.\/)?aviso-legal\.html"/);
  }
  assert.deepEqual(sitemapUrls(), []);
  assert.doesNotMatch(read('robots.txt'), /Disallow:\s*\//);
  for (const file of files()) {
    const html = read(file);
    assert.match(html, /name="robots" content="noindex, follow"/, file);
    assert.equal(canonical(html), undefined, file);
    assert.doesNotMatch(html, /pymescontrol\.(com|github\.io)|\[NICHO\]|\[CIUDAD\]|Mentoría|2\.000|2,000|2000/, file);
    assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, file);
    for (const [, rawHref] of html.matchAll(/(?:href|src)="([^"]*)"/gi)) {
      const href = rawHref.replaceAll('&amp;', '&');
      if (/^(?:[a-z]+:|\/\/)/i.test(href)) continue;
      const [route, fragment] = href.split('#');
      const pathname = route.split('?')[0];
      const target = pathname ? path.resolve(temp, path.dirname(file), decodeURIComponent(pathname)) : path.join(temp, file);
      assert.ok(target.startsWith(temp + path.sep), `${file}: escapes site`);
      assert.ok(fs.existsSync(target), `${file}: missing ${href}`);
      if (fragment) assert.ok(fs.readFileSync(target, 'utf8').includes(`id="${fragment}"`), `${file}: missing #${fragment}`);
    }
    for (const [, attrs, script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (/application\/ld\+json/.test(attrs)) JSON.parse(script);
      else new vm.Script(script, {filename: file});
    }
  }
  new vm.Script(read('assets/js/contacto.js'));
});

test('a configured custom domain keeps every page out of indexing until launch', () => {
  const preview = {baseUrl: 'https://erestuweb.com/', indexingEnabled: false};
  expectBuild(preview);
  try {
    assert.equal(read('CNAME').trim(), new URL(preview.baseUrl).hostname);
    assert.equal(files().length, 29);
    const destinations = {'consultoria-vip.html': 'servicio.html', 'plantilla-nicho.html': ''};
    for (const file of files()) {
      const target = Object.hasOwn(destinations, file) ? destinations[file] : file === 'index.html' ? '' : file;
      assert.equal(canonical(read(file)), preview.baseUrl + target, file);
      assert.ok(read(file).includes(`<meta property="og:url" content="${preview.baseUrl + target}">`), file);
      assert.match(read(file), /name="robots" content="noindex, follow"/, file);
    }
    assert.deepEqual(sitemapUrls(), []);
    assert.doesNotMatch(read('robots.txt'), /Sitemap:/);
  } finally {
    expectBuild(staging);
  }
});

test('enabling the site does not automatically index unreviewed local pages', () => {
  const saved = new Map(localSources.map(file => [file, read(file)]));
  for (const [file, original] of saved) write(file, JSON.stringify(JSON.parse(original).map(page => ({...page, localReview: {...page.localReview, approved:false}}))));
  try {
  expectBuild(production);
  const urls = sitemapUrls();
  assert.equal(urls.length, 13);
  assert.deepEqual(urls.slice(0,3), [production.baseUrl, production.baseUrl + 'servicio.html', production.baseUrl + 'metodologia.html']);
  assert.equal(urls.filter(url=>url.includes('/guias/')).length,10);
  for (const url of urls) {
    const file = url.slice(production.baseUrl.length) || 'index.html';
    assert.equal(canonical(read(file)), url);
    assert.match(read(file), /name="robots" content="index, follow"/);
  }
  for (const file of [...landingFiles, 'contacto.html', 'aviso-legal.html', 'privacidad.html', 'condiciones.html', ...aliases]) {
    assert.match(read(file), /name="robots" content="noindex, follow"/, file);
  }
  for (const file of landingFiles) assert.equal(canonical(read(file)), production.baseUrl + file);
  assert.match(read('robots.txt'), /Sitemap: https:\/\/example.com\/prueba\/sitemap.xml/);
  } finally {
    for (const [file, original] of saved) write(file, original);
    expectBuild(staging);
  }
});

test('local indexing requires explicit editorial approval and recorded evidence', () => {
  const originals = new Map(localSources.map(file => [file, read(file)]));
  const setReview = review => {
    for (const [file, original] of originals) {
      write(file, JSON.stringify(JSON.parse(original).map(page => ({...page, localReview: review}))));
    }
  };
  try {
    for (const review of [{approved: true, evidence: []}, {approved: true, evidence: [' ']}, {approved: false, evidence: ['Internal test evidence']}]) {
      setReview(review);
      expectBuild(production);
      assert.equal(sitemapUrls().length, 13);
      for (const file of landingFiles) assert.match(read(file), /name="robots" content="noindex, follow"/, file);
    }
    setReview({approved: true, evidence: ['Internal test fixture: explicit editorial review; not an actual business claim.']});
    expectBuild(production);
    const urls = sitemapUrls();
    assert.equal(urls.length, 23);
    assert.equal(new Set(urls).size, 23);
    for (const file of landingFiles) {
      assert.ok(urls.includes(production.baseUrl + file), file);
      assert.equal(canonical(read(file)), production.baseUrl + file);
      assert.match(read(file), /name="robots" content="index, follow"/, file);
    }
    for (const file of ['contacto.html', 'aviso-legal.html', 'privacidad.html', 'condiciones.html', ...aliases]) assert.match(read(file), /name="robots" content="noindex, follow"/, file);
    expectBuild(staging);
    assert.deepEqual(sitemapUrls(), []);
    for (const file of landingFiles) assert.match(read(file), /name="robots" content="noindex, follow"/, file);
  } finally {
    for (const [file, original] of originals) write(file, original);
    expectBuild(production);
  }
});

test('all generator entry points produce identical output repeatedly', () => {
  const generated = [...files(), 'assets/js/contacto.js', 'sitemap.xml', 'robots.txt', 'docs/inventario-captacion.csv'];
  const before = new Map(generated.map(file => [file, read(file)]));
  for (const command of ['build-site.js', 'generate-nichos.js', 'generate-sitemap.js']) {
    expectBuild(production, command);
    assert.deepEqual(files().sort(), generated.filter(file => file.endsWith('.html')).sort());
    for (const [file, content] of before) assert.equal(read(file), content, `${command}: changed ${file}`);
  }
});

test('invalid publishing configuration fails before changing generated output', () => {
  const before = new Map([...files(), 'sitemap.xml', 'robots.txt'].map(file => [file, read(file)]));
  for (const invalid of [
    {baseUrl: '', indexingEnabled: true},
    {baseUrl: 'http://example.com/', indexingEnabled: true},
    {baseUrl: 'https://example.com/?x=1', indexingEnabled: true},
    {baseUrl: 'https://user:password@example.com/', indexingEnabled: true},
    {baseUrl: '', indexingEnabled: 'false'}
  ]) {
    assert.notEqual(build(invalid).status, 0);
    for (const [file, content] of before) assert.equal(read(file), content, file);
  }
});

test('confirmed offer is consistent without invented financing or SEO guarantees', () => {
  const offer = JSON.parse(read('content/servicio.json'));
  assert.equal(offer.price, '99.99');
  assert.equal(offer.billing, 'one_time');
  assert.equal(offer.taxIncluded, true);
  assert.equal(offer.financingMonths, null);
  for (const file of files().filter(file => ![...aliases, 'aviso-legal.html', 'privacidad.html', 'condiciones.html'].includes(file))) {
    const html = read(file);
    assert.match(html, /99,99/, file);
    assert.match(html, /Pago único|pago único/, file);
    assert.match(html, /IVA incluido/, file);
    assert.doesNotMatch(html, /financiación|financiar|tres meses|3 meses|33,33/i, file);
    assert.doesNotMatch(html, /Estamos validando|conexión necesaria|flujo de edición previsto|\bTAE\b|\bTIN\b|sin intereses|33,33|posicionamiento garantizado|primera posición garantizada|alojamiento gratuito de por vida|indestructible/i, file);
  }
  assert.match(read('servicio.html'), /desde el chat de ChatGPT en tu móvil/);
});

test('contact recognizes locality and guide links without trusting arbitrary query content', () => {
  function run(query) {
    const nodes = Object.fromEntries(['contact-form','contact-fields','contact-unavailable','city','proposal-source','business','sector','message','contact-result'].map(id=>[id,{value:'',hidden:true,textContent:''}]));
    nodes['contact-form'].addEventListener = (name,fn)=>{ nodes['contact-form'][name]=fn; };
    nodes['contact-form'].reportValidity = ()=>true;
    nodes['contact-result'].replaceChildren = (...children)=>{ nodes['contact-result'].children=children; };
    const created=[];
    const document={getElementById:id=>nodes[id],createTextNode:text=>({textContent:text}),createElement:()=>{const el={focus(){this.focused=true;}};created.push(el);return el;}};
    vm.runInNewContext(read('assets/js/contacto.js'),{window:{location:{search:query}},document,URLSearchParams});
    return {nodes,created};
  }
  assert.match(read('contacto.html'), /<fieldset id="contact-fields" disabled>/);
  const local=run('?pagina=riaza');
  assert.equal(local.nodes['contact-fields'].disabled,false);
  assert.equal(local.nodes['contact-unavailable'].hidden,true);
  assert.equal(local.nodes.city.value,'Riaza');
  assert.equal(local.nodes['proposal-source'].hidden,false);
  const guide=run('?guia=cambiar-fotos');
  assert.equal(guide.nodes.city.value,'');
  assert.equal(guide.nodes['proposal-source'].textContent,'Fotografías');
  const unknown=run('?guia=%3Cscript%3E&pagina=__proto__');
  assert.equal(unknown.nodes['proposal-source'].hidden,true);
  guide.nodes.business.value='Tienda & taller';
  guide.nodes.city.value='Segovia';
  guide.nodes.message.value='Quiero cambiar fotos.\nSin perder mi diseño.';
  guide.nodes.sector.options=[{text:'Otra actividad'}];
  guide.nodes.sector.selectedIndex=0;
  guide.nodes['contact-form'].submit({preventDefault(){}});
  assert.equal(guide.created.length,1);
  const url = new URL(guide.created[0].href);
  assert.equal(url.protocol,'https:');
  assert.equal(url.hostname,'wa.me');
  assert.equal(url.pathname,'/34691223199');
  assert.match(url.searchParams.get('text'), /Propuesta consultada: Fotografías/);
  assert.doesNotMatch(url.searchParams.get('text'), /financi|meses|undefined/i);
  assert.ok(url.searchParams.get('text').includes('Quiero cambiar fotos.\nSin perder mi diseño.'));
  assert.equal(guide.nodes['contact-result'].hidden,false);
  assert.equal(guide.created[0].focused,true);
  guide.nodes.message.value='La consulta corregida';
  guide.nodes['contact-form'].input();
  assert.equal(guide.nodes['contact-result'].hidden,true);
  assert.equal(guide.nodes['contact-result'].children.length,0);
  guide.nodes['contact-form'].submit({preventDefault(){}});
  const revised = new URL(guide.created[1].href).searchParams.get('text');
  assert.ok(revised.includes('La consulta corregida'));
  assert.ok(!revised.includes('Quiero cambiar fotos.'));
  guide.nodes['contact-form'].change();
  assert.equal(guide.nodes['contact-result'].hidden,true);
});

test('the offer explains assisted access, allowed content and separately priced design', () => {
  const home=read('index.html');
  assert.match(home,/Creamos tu web\. Tú la cambias con ChatGPT\./);
  assert.match(home,/Pon el corte de pelo a 16 €/);
  assert.match(home,/Te enviamos un enlace/);
  assert.match(home,/Conservamos acceso con tu permiso/);
  assert.doesNotMatch(home,/plugin|complemento de edición/i);
  assert.match(home,/Dominio aparte/);
  assert.match(home,/Te damos presupuesto antes de hacer el trabajo/);
  const access=read('guias/conectar-chatgpt.html');
  assert.match(access,/conexión asistida/);
  assert.match(access,/asignación es la que determina/);
  assert.match(access,/No necesitamos tu contraseña/);
  const scope=read('guias/diseno-a-medida.html');
  assert.match(scope,/contenidos autorizados/);
  assert.match(scope,/presupuesto/);
  for(const file of files()) assert.doesNotMatch(read(file),/gratis para siempre|primer puesto garantizado|alojamiento gratuito de por vida|puedes cambiar absolutamente todo/i,file);
});



test('portable export includes only public assets, a real 404 and the noindex header', () => {
  expectBuild(staging);
  const result = spawnSync(process.execPath, ['export-site.js'], {cwd:temp, encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);
  assert.ok(fs.existsSync(path.join(temp,'dist/index.html')));
  assert.ok(fs.existsSync(path.join(temp,'dist/privacidad.html')));
  assert.match(read('dist/404.html'), /Página no encontrada/);
  assert.match(read('dist/_headers'), /X-Robots-Tag: noindex, follow/);
  for(const entry of ['.git','content','docs','tests','lib','CNAME','site.config.json']) assert.equal(fs.existsSync(path.join(temp,'dist',entry)),false,entry);
  const {createHash}=require('node:crypto');
  const snapshot=()=>fs.readdirSync(path.join(temp,'dist'),{recursive:true}).sort().filter(file=>fs.statSync(path.join(temp,'dist',file)).isFile()).map(file=>[file,createHash('sha256').update(fs.readFileSync(path.join(temp,'dist',file))).digest('hex')]);
  const before=snapshot();
  assert.equal(spawnSync(process.execPath,['export-site.js'],{cwd:temp}).status,0);
  assert.deepEqual(snapshot(),before);
  expectBuild(production);
  assert.equal(spawnSync(process.execPath,['export-site.js'],{cwd:temp}).status,0);
  assert.equal(fs.existsSync(path.join(temp,'dist/_headers')),false);
  expectBuild(staging);
});

test('Cloudflare export uses served URLs and keeps pages.dev out of search without changing GitHub output', () => {
  const config = {baseUrl:'https://example.com/', indexingEnabled:true};
  const exportPages = () => {
    const result = spawnSync(process.execPath, ['export-site.js','--cloudflare-pages'], {cwd:temp, encoding:'utf8'});
    assert.equal(result.status,0,result.stderr);
  };
  try {
    expectBuild(config);
    const originalContact = read('contacto.html');
    const originalPrivacy = read('privacidad.html');
    exportPages();
    assert.equal(read('contacto.html'),originalContact);
    assert.equal(read('privacidad.html'),originalPrivacy);
    assert.match(read('privacidad.html'),/mediante GitHub Pages/);
    assert.match(read('dist/privacidad.html'),/mediante Cloudflare Pages/);
    assert.match(read('dist/privacidad.html'),/https:\/\/www.cloudflare.com\/privacypolicy\//);
    assert.equal(canonical(read('dist/contacto.html')),'https://example.com/contacto');
    assert.equal(canonical(read('dist/index.html')),'https://example.com/');
    assert.match(read('dist/plantilla-nicho.html'), /content="0; url=\.\/#localidades"/);
    assert.match(read('dist/consultoria-vip.html'), /content="0; url=servicio"/);
    const sitemap = [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
    assert.equal(sitemap.length,23);
    assert.ok(sitemap.every(url=>!new URL(url).pathname.endsWith('.html')));
    for (const file of fs.readdirSync(path.join(temp,'dist'),{recursive:true}).filter(file=>file.endsWith('.html'))) {
      const html = read('dist/'+file);
      assert.doesNotMatch(html,/<meta property="og:url" content="[^"]*\.html"/);
      for (const [,value] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
        const href=value.replaceAll('&amp;','&');
        if (/^(?:[a-z]+:|\/\/)/i.test(href)) continue;
        const base=new URL(file==='index.html'?'':file.replace(/\.html$/,''),config.baseUrl);
        const url=new URL(href,base);
        assert.ok(!url.pathname.endsWith('.html'),file+': unnecessary redirect '+href);
        const name=decodeURIComponent(url.pathname.slice(1));
        const candidates=[name,name+'.html',name+'index.html'];
        const target=candidates.find(p=>fs.existsSync(path.join(temp,'dist',p))&&fs.statSync(path.join(temp,'dist',p)).isFile());
        assert.ok(target,file+': missing destination '+href);
        if(url.hash) assert.ok(read('dist/'+target).includes(`id="${url.hash.slice(1)}"`),file+': missing fragment '+href);
      }
    }
    const headers=read('dist/_headers');
    assert.match(headers,/https:\/\/:project.pages.dev\/\*\n  X-Robots-Tag: noindex/);
    assert.match(headers,/https:\/\/:version\.:project.pages.dev\/\*\n  X-Robots-Tag: noindex/);
    assert.ok(!headers.startsWith('/*\n'));
    expectBuild({...config,indexingEnabled:false});
    exportPages();
    assert.ok(read('dist/_headers').startsWith('/*\n  X-Robots-Tag: noindex, follow'));
    assert.ok(!read('dist/sitemap.xml').includes('<loc>'));
  } finally { expectBuild(staging); }
});
