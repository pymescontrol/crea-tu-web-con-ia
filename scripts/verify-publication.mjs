import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

// Read-only HTTP checks. Run export-site.js --cloudflare-pages first.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const origin=new URL(process.argv[2] || 'https://erestuweb-comercial.pages.dev');
assert.equal(origin.protocol,'https:');
assert.ok(!origin.username && !origin.password && !origin.search && !origin.hash);
assert.equal(origin.pathname,'/');
const dist=path.join(root,'dist');
assert.ok(fs.existsSync(path.join(dist,'.generated-by-erestuweb')),'Generate dist first');
const config=JSON.parse(fs.readFileSync(path.join(root,'site.config.json'),'utf8'));
assert.equal(config.indexingEnabled,false,'These are prelaunch checks; do not turn off safeguards to pass them.');
const files=fs.readdirSync(dist,{recursive:true}).map(x=>x.split(path.sep).join('/')).filter(x=>fs.statSync(path.join(dist,x)).isFile());
const passed=[];
async function request(p,options={}){
 return fetch(new URL(p,origin),{...options,signal:AbortSignal.timeout(20000)});
}
const html=files.filter(x=>x.endsWith('.html'));
for(let offset=0;offset<html.length;offset+=5){
 await Promise.all(html.slice(offset,offset+5).map(async file=>{
  const route=file==='index.html'?'/':'/'+file.replace(/\.html$/,'');
  const r=await request(route);
  assert.equal(r.status,200,route+' status');
  assert.match(r.headers.get('x-robots-tag') || '',/noindex/,route+' HTTP robots');
  const body=await r.text();
  assert.match(body,/<meta name="robots" content="noindex, follow">/,route+' HTML robots');
  if(file!=='404.html'){
   const expected=fs.readFileSync(path.join(dist,file),'utf8').match(/<link rel="canonical" href="([^"]+)"/)?.[1];
   if(expected)assert.ok(body.includes('href="'+expected+'"'),route+' canonical');
  }
  passed.push(route);
 }));
}
const assets=files.filter(x=>x.startsWith('assets/'));
for(const file of assets){const r=await request('/'+file);assert.equal(r.status,200,file);await r.arrayBuffer();}
for(const route of ['/missing-continuity-check-20261205','/docs/CONTINUIDAD.md','/content/servicio.json','/lib/comercial.js','/site.config.json','/CNAME']){
 const r=await request(route); assert.equal(r.status,404,route+' must not expose source');
}
const redirected=await request('/contacto.html?guia=cambiar-fotos',{redirect:'manual'});
assert.ok([301,302,307,308].includes(redirected.status));
const target=new URL(redirected.headers.get('location'),origin);
assert.equal(target.pathname,'/contacto');assert.equal(target.search,'?guia=cambiar-fotos');
const sitemap=await request('/sitemap.xml');assert.equal(sitemap.status,200);assert.ok(!(await sitemap.text()).includes('<loc>'));
const robots=await request('/robots.txt');assert.equal(robots.status,200);assert.match(await robots.text(),/User-agent:/);
const privacy=await request('/privacidad');assert.match(await privacy.text(),/Cloudflare Pages/);
console.log(JSON.stringify({checkedAt:new Date().toISOString(),origin:origin.origin,pages:passed.length,assets:assets.length,noindexHtmlAndHeaders:true,sourcePathsNotExposed:true,htmlRedirectPreservesQuery:true,sitemapEmpty:true,privacyNamesCloudflare:true,mutations:0},null,2));
