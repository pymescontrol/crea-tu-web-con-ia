# Pymes Control — Tu web. Tu control.

Web comercial de Pymes Control en https://erestuweb.com/. Continuidad y alojamiento revisados el 5 de diciembre de 2026.

Para continuar desde otro chat, leer primero [AGENTS.md](AGENTS.md) y [docs/CONTINUIDAD.md](docs/CONTINUIDAD.md). La web provisional está publicada en [Cloudflare Pages](https://erestuweb-comercial.pages.dev/), con integración automática de `main`. El dominio continúa con su alojamiento anterior hasta autorizar la migración. La indexación sigue desactivada.

- 10 guías explicativas nuevas: precios, fotos, textos, horarios, catálogo, primer negocio, coste, búsquedas locales, diseño y conexión.
- 10 localidades conservadas, con ejemplos de edición propios: Riaza, Segovia, Aranda de Duero, Sepúlveda, Cuéllar, El Espinar, La Granja, Ayllón, Pedraza y Soria.
- 4 páginas generales: inicio, servicio, proceso y contacto.
- Aviso legal, privacidad, condiciones y 2 alias históricos. Total: 29 HTML, de ellos 24 comerciales.
- Sin testimonios, puntuaciones ni maqueta de opiniones. Los ejemplos de uso están identificados como ilustrativos.

## Oferta y público

99,99 €, pago único, IVA incluido, sin financiación a plazos. Dominio y renovaciones aparte. Diseño posterior y ampliaciones con presupuesto. Las ediciones que hace el cliente en los contenidos preparados no llevan cuota mensual de Pymes Control ni cobro por edición. La asistencia de contenido encargada es gratuita el primer mes desde entrega y pago; después, 20 € más IVA por cambio, con alcance acordado previamente.

Enfoque prioritario: personas jóvenes que están construyendo pequeños negocios de barrio, pueblos o servicios online, desde la apertura hasta los primeros años. No hay requisito de edad. Atención desde Segovia y online, con cobertura comercial de Sierra de Madrid, Castilla y León y Castilla-La Mancha. No se inventan oficinas, cobertura de los clientes, liderazgo de mercado ni un estudio de demanda.

Diseño a medida, textos trabajados con el cliente, fotos reales preferentes y cinco a diez páginas como orientación según alcance acordado. La oferta básica no incluye cobro online, reservas automáticas ni existencias sincronizadas.

El servicio de edición es un piloto con conexión asistida. Ya hay pruebas de consulta, edición y publicación; la prueba de adjunto de imagen se completó en escritorio en diciembre. La disponibilidad en la cuenta y dispositivo de cada cliente se comprueba durante la entrega. No se anuncia un plugin público ni compatibilidad universal. No se promete primera posición en Google ni servicios externos gratuitos de por vida.

## Desarrollo

Sin dependencias de aplicación. Node.js para generar y probar.

```sh
node build-site.js
node --test tests/site.test.js
node export-site.js
# Para Cloudflare Pages:
node export-site.js --cloudflare-pages
```

Editar fuentes y regenerar:

| Fuente | Función |
|---|---|
| content/servicio.json | Oferta, precio, contacto y alcance |
| lib/comercial.js | Portada, servicio y proceso |
| content/guias-servicio.json | Diez guías explicativas |
| lib/guias.js / generate-guias.js | Validación, directorio y generación de guías |
| content/localidades-centro.json / localidades-entorno.json | Diez localidades y ejemplos de cambio |
| content/guias-locales.json | Contexto documental, fuentes y fichas locales |
| lib/catalogo.js / generate-nichos.js | Localidades, alias e inventario |
| generate-pages.js | Páginas generales, aviso legal y formulario |
| lib/legal-pages.js | Privacidad y condiciones del servicio |
| lib/marketing.js | Cabecera, pie y oferta compartidos |
| content/legal.json | Datos del titular; no modificar sin instrucción |
| assets/css/venta.css | Identidad azul, cian, menta y blanco |
| generate-sitemap.js / site.config.json | Controles de indexación |

El formulario admite `?pagina=riaza` o `?guia=cambiar-fotos`, ignora identificadores desconocidos y prepara localmente una consulta para WhatsApp. Solo al abrir el enlace se comparte el texto con ese servicio; el usuario revisa y decide si envía el mensaje. Sin JavaScript o si falla su carga, el formulario permanece desactivado y se ofrecen enlaces directos de contacto. No envía datos al alojamiento, no guarda los campos y no cobra.

`export-site.js` genera `dist/` con los archivos públicos, una página 404 y la cabecera noindex mientras la indexación esté desactivada. No incluye fuentes, documentación interna ni CNAME de GitHub. Es una salida regenerable, ignorada por Git, para un alojamiento estático compatible; crearla no cambia el alojamiento. El modo `--cloudflare-pages` adapta las URLs sin extensión, conserva noindex en pages.dev y cambia la identificación del alojamiento solo en la privacidad exportada.

Los comandos antiguos generate-nichos.js y generate-sitemap.js ejecutan la generación completa. lib/retiradas.js retira únicamente las 110 salidas antiguas enumeradas. Las pruebas trabajan en una copia temporal: validan enlaces, fragmentos, formulario, oferta, retirada, indexación y repetibilidad. No certifican resultados en Google.

## Publicación y buscadores

URL de revisión anterior a la conexión del dominio: https://pymescontrol.github.io/crea-tu-web-con-ia/

El dominio utiliza `baseUrl: "https://erestuweb.com/"` y el archivo `CNAME`. La API de GitHub confirmó el 3 de diciembre el dominio asociado, certificado aprobado y HTTPS obligatorio; el titular ya cambió los registros de DonDominio. Las 29 páginas conservan noindex y canonical del dominio; el sitemap sigue vacío. Noindex no hace privada la web. Véase `docs/conectar-erestuweb.md`.

Las diez localidades tienen revisión editorial documentada en `docs/revision-local-2026-12-03.md`. Sus fuentes de octubre no se presentan como una investigación externa nueva de diciembre. La aprobación editorial no certifica resultados de Google. `indexingEnabled` sigue en `false`.

El titular confirmó teléfono y WhatsApp como canales y solicitó el nombre público Francisco David Vargas. El correo existente se conserva como contacto legal. Confirmó también que aún no está dado de alta; revisar obligaciones de inicio e identificación fiscal antes de operar. El proyecto separado de Cloudflare Pages `erestuweb-comercial` ya sirve la copia provisional; falta migrar el dominio y revisar el lanzamiento. Véanse `docs/CONTINUIDAD.md`, `docs/dominio-y-lanzamiento.md` y `docs/alojamiento-estatico.md`.

Cuando se acuerde activar la indexación tras revisar el lanzamiento:

- Sin indexación: 0 URLs.
- Indexación global, localidades pendientes: 13 URLs (3 generales y 10 guías).
- Con las diez localidades aprobadas con evidencia: 23 URLs.
- Contacto, aviso legal, privacidad, condiciones y alias quedan fuera.

El sitio comercial se publica por separado de la demo de clientes y del servicio de edición. Esta revisión no modifica ninguno de los plugins ni los permisos de sus repositorios.


