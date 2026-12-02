const fs = require('node:fs');
const path = require('node:path');
const {root, escapeHtml: esc} = require('./lib/site');
const {shell, offerCard} = require('./lib/marketing');
const {getGuides} = require('./lib/guias');
module.exports = function generate(config) {
  const guides = getGuides();
  fs.mkdirSync(path.join(root, 'guias'), {recursive:true});
  for (const guide of guides) {
    const body = `<section class="hero guide-hero"><div class="wrap"><p class="breadcrumbs"><a href="../index.html">Inicio</a> / <a href="../index.html#guias">Guías</a> / ${esc(guide.tag)}</p><p class="eyebrow">${esc(guide.tag)} · Pymes Control</p><h1>${esc(guide.h1)}</h1><p class="lead">${esc(guide.intro)}</p><div class="actions"><a class="button" href="../contacto.html?guia=${guide.id}">Quiero una web así</a><a href="#lectura" class="button secondary">Ver cómo funciona</a></div></div></section>
    <div id="lectura" class="wrap layout section"><article class="article"><nav class="contents" aria-label="En esta guía"><p class="eyebrow">En esta guía</p><ol>${guide.sections.map((s,i)=>`<li><a href="#paso-${i+1}">${esc(s.heading)}</a></li>`).join('')}</ol></nav>
    ${guide.sections.map((s,i)=>`<section id="paso-${i+1}" data-editorial="specific"><h2>${esc(s.heading)}</h2>${s.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}${s.items?'<ul class="checklist">'+s.items.map(p=>'<li>'+esc(p)+'</li>').join('')+'</ul>':''}${s.example?`<div class="example"><p class="eyebrow">Ejemplo de uso · ilustrativo</p><h3>Lo que puedes pedir</h3><blockquote>«${esc(s.example.prompt)}»</blockquote><h3>Qué ocurre después</h3><p>${esc(s.example.result)}</p><h3>Tu revisión</h3><p>${esc(s.example.review)}</p></div>`:''}</section>`).join('')}
    <section class="faq"><h2>Resolvemos tus dudas</h2>${guide.faq.map(q=>`<details><summary>${esc(q.question)}</summary><p>${esc(q.answer)}</p></details>`).join('')}</section>
    <section><h2>Cuéntanos qué cambiarías en tu web</h2><p>No necesitas traer una lista técnica. Dinos tu actividad y qué actualizas a menudo: te explicamos qué podemos dejar preparado.</p><a class="button" href="../contacto.html?guia=${guide.id}">Hablar de mi negocio</a></section></article>
    <aside class="aside-stack">${offerCard({prefix:'../',contact:'contacto.html?guia='+guide.id})}<section class="card"><h2>Para seguir leyendo</h2><ul class="checklist">${guide.related.map(id=>{const g=guides.find(g=>g.id===id);return '<li><a href="../'+g.file+'">'+esc(g.tag)+'</a></li>';}).join('')}</ul><a href="../index.html#guias">Las diez guías</a></section></aside></div>`;
    fs.writeFileSync(path.join(root, guide.file), shell({file:guide.file,title:guide.title,description:guide.description,body,config,prefix:'../'}));
  }
  console.log(guides.length + ' guías explicativas generadas.');
};
