# Preparación de erestuweb.com — 2 de diciembre de 2026

El titular confirma la compra de `erestuweb.com` y pide continuar su conexión desde este chat. La rama `codex/conectar-erestuweb` prepara `CNAME` y las direcciones canonical/og:url de las 27 páginas, manteniendo noindex. El titular ya ha facilitado la zona DNS de DonDominio y se ha confirmado la validación ICANN. Se coordina la incorporación a `main` con la edición del ANAME raíz y el CNAME www por el titular. Pages puede redirigir la URL de revisión mientras se completa la propagación; falta comprobar DNS y HTTPS.

La consulta a GitHub confirmó `cname: null`, publicación desde `main` y despliegue correcto de `9885aa7`. El acceso HTTP directo al dominio, a la URL pública de Pages y a la consulta DNS fue bloqueado por la red de este entorno; no se ha diagnosticado ningún fallo real de esos servicios. El proveedor DNS es DonDominio y los registros compartidos por el titular todavía apuntan al parking; falta comprobar su cambio y propagación. Procedimiento preparado en [conectar-erestuweb.md](conectar-erestuweb.md).

El histórico siguiente conserva decisiones anteriores; esta actualización sustituye las menciones al dominio sin elegir o sin comprar. La compra no activa por sí sola el lanzamiento comercial ni la indexación.

---

# Actualización del 2 de diciembre de 2026

Se añaden diez guías explicativas, se conservan las diez localidades y cuatro páginas generales, más aviso legal y alias: 27 HTML. Se eliminan por completo las opiniones ficticias y su generador. El acceso de edición ya funciona como piloto con conexión asistida; véase edicion-desde-chatgpt.md. Esta revisión conserva noindex, la URL de GitHub Pages y el aviso legal en borrador. No compra dominio ni activa el lanzamiento comercial.

Con la nueva estructura: cero URLs sin indexación, trece al activar globalmente con localidades pendientes y veintitrés si se aprueban también las diez localidades. Antes de activar la indexación siguen pendientes la revisión de condiciones y alojamiento y las comprobaciones del lanzamiento. El histórico siguiente no sustituye esta actualización.

---

# Dominio y preparación del lanzamiento

Se prepara **una web con diez páginas de captación**, cuatro generales, un borrador de aviso legal y dos accesos antiguos. La marca visible es Pymes Control. No hay dominio definitivo elegido ni registrado en esta tarea.

## Dominio

Prioridad indicada por el titular el 18 de octubre: investigar y actualizar las diez páginas y subir la web; la elección del dominio se abordará después. No bloquear esa preparación por la decisión de dominio. La indexación sigue desactivada.

`site.config.json` mantiene `baseUrl` vacío. No se generan canonicals ni `og:url` hacia un dominio ajeno. Evitar introducir `pymescontrol.com` sin propiedad confirmada. Las propuestas anteriores `tuwebporchat.com`, `tuwebeditable.com` y `webentumovil.com` no tienen disponibilidad verificada; no son dominios reservados ni una recomendación final.

Elegir un nombre claro y recordable, comprobar disponibilidad y posibles conflictos de marca. Las palabras del dominio por sí solas no garantizan posiciones en Google. No comprar, configurar DNS ni cambiar el dominio sin la decisión del titular.

La consulta de disponibilidad .com mediante `rdap.verisign.com` estaba bloqueada por la política de red; el dominio se añadió a un borrador de configuración, sin constancia de aplicación. Comprobar el estado actual antes de consultar. Una denegación del proxy no informa sobre si el dominio está libre. Confirmar finalmente con un registrador.

## Condiciones confirmadas y pendientes

Confirmado: creación web, 99,99 € con IVA, pago único y financiación posible en tres meses. Tamaño orientativo de cinco a diez páginas, ampliable según lo acordado; contacto opcional por WhatsApp y llamada, sin compra online; textos redactados por Pymes Control tras hablar con el negocio y fotografías preferentemente reales aportadas por el cliente. Dominio a cargo del cliente. Objetivo de entrega de una semana, sin garantía de indexación ni posiciones en ese plazo. Beneficio de edición desde el chat de ChatGPT en el móvil; implementación pendiente, sin explicar detalles técnicos en el sitio.

El titular ha retirado la oferta comercial de devolución y ha aclarado que la asistencia para cambios que el cliente no pueda hacer es gratuita durante el primer mes desde que tiene la web y ha pagado. Después, los cambios encargados cuestan 20 € más IVA, con alcance e importe total acordados antes de realizarlos. No se ofrece un mes de prueba gratuita del servicio. Véase `docs/condiciones-servicio-borrador.md`. Pendientes también financiación detallada, comprobación del alojamiento actual y sus condiciones de uso, datos fiscales y obligaciones de identificación del vendedor y validación de la edición. No inventar intereses, cuotas, cargos futuros ni gratuidad perpetua.

## Revisión de las diez páginas

Las fuentes están en `content/localidades-centro.json`, `content/localidades-entorno.json` y `content/guias-locales.json`. Cada localidad conserva `localReview.approved: false` con evidencia documental ya registrada. Falta contrastar utilidad comercial y solapamiento. Véase `docs/investigacion-local-realizada.md`.

El campo de aprobación editorial no representa una certificación de Google. Registrar referencias y razones comprobadas para la decisión. No aprobar una página por longitud, variedad de sinónimos o diferencias de color.

El titular autorizó incorporar su nombre, NIF y domicilio al aviso legal. La atención habitual es online y por teléfono, sin atención al público en ese domicilio; las visitas al negocio del cliente se acuerdan previamente según la ubicación. El documento sigue como borrador pendiente de revisión antes del lanzamiento; los datos facilitados no acreditan altas fiscales ni de Seguridad Social.

## Publicación e indexación

1. Elegir, registrar y conectar el dominio HTTPS y acordar el alojamiento.
2. Configurar `baseUrl` con ese dominio, manteniendo `indexingEnabled: false` durante la revisión.
3. Ejecutar `node build-site.js` y las pruebas. Desplegar con sincronización de eliminaciones para retirar también las 110 salidas antiguas del servidor.
4. Comprobar en la versión publicada el contenido, el formulario, la edición ofrecida, la respuesta HTTP y los canonicals. Las URL antiguas retiradas deben responder 404/410 cuando no tienen equivalente; no redirigirlas en bloque a la portada.
5. Tras la revisión general y local, activar las páginas aprobadas y la opción global, regenerar y verificar sitemap. Contacto y alias permanecen fuera.
6. Verificar el dominio en Search Console y revisar el resultado real antes de ampliar el catálogo.

Sitemap: cero URLs con indexación desactivada; tres generales si solo se activa la opción global; hasta trece cuando las diez localidades estén aprobadas. Robots permite rastrear para leer `noindex`; esta medida no hace privados los borradores.

La versión de revisión se publicó en GitHub Pages desde `main` el 22 de octubre de 2026, con despliegue correcto de la revisión `3d81807`. URL de revisión: https://pymescontrol.github.io/crea-tu-web-con-ia/. No se ha comprado un dominio ni solicitado indexación en esta tarea. Esta vista pública mantiene noindex; no es un espacio privado ni resuelve las condiciones pendientes del lanzamiento comercial.

