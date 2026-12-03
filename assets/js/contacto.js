'use strict';
(function initialiseContact({choices, guides, phone, price}) {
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
})({"choices":{"riaza":{"city":"Riaza","label":"Riaza · Tu alojamiento al día: fotos, condiciones y tarifas"},"segovia":{"city":"Segovia","label":"Segovia · Tu comercio o servicio, con precios bajo tu control"},"aranda-de-duero":{"city":"Aranda de Duero","label":"Aranda de Duero · Una carta actualizada desde el móvil"},"sepulveda":{"city":"Sepúlveda","label":"Sepúlveda · Horarios y acceso claros antes de que te visiten"},"cuellar":{"city":"Cuéllar","label":"Cuéllar · De tus redes a un catálogo que puedas mantener"},"el-espinar":{"city":"El Espinar","label":"El Espinar · Tus servicios y tu zona de trabajo, bien explicados"},"la-granja":{"city":"La Granja","label":"La Granja · Actividades y sesiones que se entienden antes de reservar"},"ayllon":{"city":"Ayllón","label":"Ayllón · Tu primera web, con lo esencial y sin cuota de edición"},"pedraza":{"city":"Pedraza","label":"Pedraza · Fotos que enseñan tu negocio y que puedes renovar"},"soria":{"city":"Soria","label":"Soria · Servicios profesionales que tu cliente entiende"}},"guides":{"cambiar-precios":{"label":"Precios y tarifas"},"cambiar-fotos":{"label":"Fotografías"},"textos-servicios":{"label":"Textos que venden con claridad"},"horarios-contacto":{"label":"Información práctica"},"catalogo-productos":{"label":"Tu escaparate online"},"web-para-empezar":{"label":"Tu primer negocio"},"web-sin-cuotas":{"label":"Precio y propiedad"},"posicionamiento-local":{"label":"Que te encuentren"},"diseno-a-medida":{"label":"Tu estilo, bien preparado"},"conectar-chatgpt":{"label":"Tus primeros pasos"}},"phone":"34691223199","price":"99.99"});
