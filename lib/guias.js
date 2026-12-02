const records = require('../content/guias-servicio.json');
const {escapeHtml: esc} = require('./site');
function getGuides() {
  const ids = new Set(records.map(item => item.id));
  if (records.length !== 10 || ids.size !== 10) throw new Error('Deben existir diez guías distintas.');
  for (const guide of records) {
    if (!/^[a-z0-9-]+$/.test(guide.id) || !['tag','title','h1','description','intro'].every(key => typeof guide[key] === 'string' && guide[key].trim()) ||
      !Array.isArray(guide.sections) || guide.sections.length < 4 ||
      !guide.sections.every(s => s.heading && Array.isArray(s.paragraphs) && s.paragraphs.length && s.paragraphs.every(p => typeof p === 'string' && p.trim()) && (!s.items || s.items.every(p => typeof p === 'string')) && (!s.example || ['prompt','result','review'].every(k => typeof s.example[k] === 'string'))) ||
      !guide.faq?.length || !guide.faq.every(q => q.question && q.answer) ||
      guide.related?.length !== 2 || guide.related.some(id => !ids.has(id) || id === guide.id)) throw new Error('Guía incompleta: ' + guide.id);
  }
  return records.map(guide => ({...guide, file:'guias/' + guide.id + '.html'}));
}
function directory(prefix = '') {
  return '<ol class="guide-directory">' + getGuides().map((g, i) => '<li><span class="guide-number" aria-hidden="true">' + String(i+1).padStart(2,'0') + '</span><div><h3><a href="' + prefix + g.file + '">' + esc(g.tag) + '</a></h3><p>' + esc(g.h1) + '</p></div><a class="guide-arrow" href="' + prefix + g.file + '" aria-label="Leer: ' + esc(g.tag) + '">→</a></li>').join('') + '</ol>';
}
module.exports = {getGuides, directory};
