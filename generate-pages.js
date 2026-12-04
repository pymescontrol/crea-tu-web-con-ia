const fs = require('node:fs');
const path = require('node:path');
const {root, escapeHtml: esc} = require('./lib/site');
const {shell, price, priceNote, editingBenefit, offerCard, offer} = require('./lib/marketing');
const {sectors, getPages} = require('./lib/catalogo');
const legal = require('./content/legal.json');
const {renderMain} = require('./lib/comercial');
const {getGuides} = require('./lib/guias');
const {renderPrivacy, renderTerms} = require('./lib/legal-pages');

function generate(config, {destination = root, hostingProvider = 'github-pages'} = {}) {
  const pages = getPages();
  const {home, service, process} = renderMain(pages);
  const contact = `<section class="hero"><div class="wrap"><p class="eyebrow">Tu web. Tu control. · ${esc(price())}</p><h1>Cuéntanos qué necesita tu negocio</h1><p class="lead">Dinos qué ofreces, en qué zona trabajas y qué te gustaría cambiar desde el móvil. Creamos tu web por 99,99 €, IVA incluido, con dominio aparte y sin cuota mensual de Pymes Control por editar tú los contenidos preparados. Acordamos el alcance antes de empezar.</p><p id="proposal-source" class="pill" hidden></p></div></section><section class="section"><div class="wrap layout"><div><form id="contact-form" class="form"><p id="contact-unavailable" class="form-note">Si el formulario no está disponible, <a href="https://wa.me/${esc(offer.contactPhone.replace(/\D/g, ''))}" rel="noreferrer">escríbenos por WhatsApp</a> o utiliza el teléfono de contacto.</p><fieldset id="contact-fields" disabled><legend class="visually-hidden">Datos para preparar tu consulta</legend><label for="business">Nombre de tu negocio</label><input id="business" name="business" required maxlength="160" autocomplete="organization"><label for="sector">Tu actividad</label><select id="sector" name="sector" required><option value="">Selecciona tu actividad</option>${sectors.map(s=>`<option value="${esc(s.slug)}">${esc(s.name)}</option>`).join('')}<option value="otro">Otra actividad</option></select><label for="city">Localidad o zona en la que atiendes</label><input id="city" name="city" required maxlength="120" autocomplete="address-level2"><label for="message">Qué te gustaría mostrar en tu web</label><textarea id="message" name="message" required maxlength="3000" placeholder="Por ejemplo: tengo una barbería, quiero mostrar mis precios y fotos, y poder actualizarlos desde ChatGPT."></textarea><button type="submit">Preparar consulta por WhatsApp</button></fieldset><p class="small">Prepararemos un mensaje en este dispositivo. Al pulsar después «Abrir WhatsApp», el texto se comparte con ese servicio para abrir el chat; tú lo revisas y decides si enviarlo. Completar el formulario no envía datos ni confirma una contratación.</p><p class="small">Responsable: ${esc(legal.holderName)}. Usaremos la información que envíes para responder y preparar tu propuesta. Consulta cómo ejercer tus derechos y el resto de información en la <a href="privacidad.html">política de privacidad</a>.</p><p id="contact-result" class="form-note" role="status" hidden></p></form><noscript><p>Para consultar tu web, <a href="https://wa.me/${esc(offer.contactPhone.replace(/\D/g, ''))}" rel="noreferrer">escríbenos por WhatsApp</a> o utiliza el teléfono de contacto.</p></noscript></div><aside class="aside-stack"><section class="offer-card"><p class="eyebrow">Creación de tu web</p><h2>Una web para tu negocio</h2><p class="price">${esc(price())}</p><p>${esc(priceNote())}</p><p>${esc(editingBenefit())}</p></section><section class="card"><h2>Hablamos directamente</h2><p>Te atendemos por teléfono y WhatsApp. Las visitas a tu negocio se valoran según la ubicación y se acuerdan previamente.</p><p><a class="button" href="https://wa.me/${esc(offer.contactPhone.replace(/\D/g, ''))}" rel="noreferrer">Escribir por WhatsApp</a></p><p><a href="tel:${esc(offer.contactPhone)}">${esc(offer.contactPhone)}</a></p></section></aside></div></section>`;
  const legalNotice = `<section class="hero"><div class="wrap"><p class="eyebrow">Identificación del titular</p><h1>Aviso legal</h1><p class="lead">Información del responsable de Pymes Control y medios de contacto.</p></div></section>
    <section class="section"><div class="wrap article">
${legal.draft ? '    <p class="form-note">Borrador en preparación. La información legal debe revisarse antes del lanzamiento comercial.</p>' : ''}
    <section><h2>Datos del titular</h2><dl><dt>Nombre</dt><dd>${esc(legal.holderName)}</dd><dt>NIF</dt><dd>${esc(legal.taxId)}</dd><dt>Nombre comercial</dt><dd>Pymes Control</dd><dt>Domicilio profesional</dt><dd>${legal.businessAddress ? esc(legal.businessAddress) : 'Pendiente de completar.'}</dd><dt>Correo electrónico</dt><dd><a href="mailto:${esc(offer.contactEmail)}">${esc(offer.contactEmail)}</a></dd><dt>Teléfono</dt><dd><a href="tel:${esc(offer.contactPhone)}">${esc(offer.contactPhone)}</a></dd></dl></section>
    <section><h2>Atención al cliente</h2><p>La atención habitual es por teléfono y WhatsApp. No hay atención al público en el domicilio indicado. Las visitas al negocio del cliente se valoran según la ubicación y se acuerdan previamente.</p></section>
    <section><h2>Información del servicio</h2><p>Esta web presenta el servicio de creación de páginas web para pequeños negocios. Puedes consultar la oferta y su alcance en <a href="servicio.html">Qué ofrecemos</a>.</p><p>Las consultas permiten concretar el encargo y sus condiciones antes de contratar. Puedes leer las <a href="condiciones.html">condiciones del servicio</a> y la <a href="privacidad.html">política de privacidad</a>.</p></section>
    </div></section>`;
  const files = [
    {file:'privacidad.html', title:'Política de privacidad | Pymes Control', description:'Información sobre consultas, datos personales, derechos y proveedores de esta web.', body:renderPrivacy({hostingProvider}), indexable:false},
    {file:'condiciones.html', title:'Condiciones del servicio | Pymes Control', description:'Precio, alcance, entrega y asistencia del servicio de creación web.', body:renderTerms(), indexable:false},
    {file:'aviso-legal.html', title:'Aviso legal | Pymes Control', description:'Identificación del titular de Pymes Control y medios de contacto.', body:legalNotice, indexable:false},
    {file:'index.html', title:`Web para tu negocio por ${price()} | Pymes Control`, description:'Web a tu medida por 99,99 €, IVA incluido. Edita textos, precios, fotos y horarios desde ChatGPT, sin cuota mensual de Pymes Control. Dominio aparte.', body:home},
    {file:'servicio.html', title:`Creación de tu web por ${price()} | Servicio y alcance`, description:'Una web creada para tu negocio por 99,99 €, IVA incluido. Consulta el alcance del servicio, la edición desde el móvil y el pago único.', body:service},
    {file:'metodologia.html', title:'Cómo creamos la web de tu negocio | Pymes Control', description:'Nos cuentas qué ofreces, acordamos los contenidos y creamos tu web. Revisamos textos, imágenes y datos de contacto contigo antes de publicar.', body:process},
    {file:'contacto.html', title:'Cuéntanos qué web necesita tu negocio | Pymes Control', description:'Consulta la creación de tu web por 99,99 €, IVA incluido. Dinos tu actividad, tu zona y lo que necesitas mostrar. Prepara tu mensaje por WhatsApp.', body:contact, indexable:false, scripts:'<script src="assets/js/contacto.js" defer></script>'}
  ];
  for (const file of files) fs.writeFileSync(path.join(destination, file.file), shell({...file, config}));
  const choices = Object.fromEntries(pages.map(p => [p.id, {city:p.city, label:`${p.city} · ${p.angle}`} ]));
  const guides = Object.fromEntries(getGuides().map(g => [g.id, {label:g.tag}]));
  const contactConfig = {choices, guides, phone:offer.contactPhone.replace(/\D/g, ''), price:offer.price};
  fs.writeFileSync(path.join(destination, 'assets/js/contacto.js'), `'use strict';\n(${initialiseContact.toString()})(${JSON.stringify(contactConfig)});\n`);
}

function initialiseContact({choices, guides, phone, price}) {
  const selectedId = new URLSearchParams(window.location.search).get('pagina');
  const guideId = new URLSearchParams(window.location.search).get('guia');
  const selected = Object.hasOwn(choices, selectedId) ? choices[selectedId] : (Object.hasOwn(guides, guideId) ? guides[guideId] : null);
  const form = document.getElementById('contact-form');
  const result = document.getElementById('contact-result');
  const clearPreparedMessage = () => {
    result.hidden = true;
    result.replaceChildren();
  };
  form.addEventListener('input', clearPreparedMessage);
  form.addEventListener('change', clearPreparedMessage);
  if (selected) {
    if (selected.city) document.getElementById('city').value = selected.city;
    document.getElementById('proposal-source').textContent = selected.label;
    document.getElementById('proposal-source').hidden = false;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const business = document.getElementById('business').value.trim();
    const sector = document.getElementById('sector');
    const city = document.getElementById('city').value.trim();
    const message = document.getElementById('message').value.trim();
    if (!business || !city || !message) return;
    const body = ['Negocio: ' + business, 'Actividad: ' + sector.options[sector.selectedIndex].text, 'Zona: ' + city,
      ...(selected ? ['Propuesta consultada: ' + selected.label] : []), '', message, '',
      `Solicito información del servicio de creación web de ${price} EUR, pago único con IVA incluido.`].join('\n');
    const link = document.createElement('a');
    link.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(body);
    link.rel = 'noreferrer';
    link.textContent = 'Abrir WhatsApp para revisar y enviar la consulta';
    link.className = 'button';
    result.replaceChildren(document.createTextNode('Consulta preparada. Todavía no se ha enviado. '), link);
    result.hidden = false;
    link.focus();
  });
  document.getElementById('contact-fields').disabled = false;
  document.getElementById('contact-unavailable').hidden = true;
}
module.exports = generate;

