# Pymes Control — Tu web. Tu control.

Web comercial de Pymes Control. Revisión de contenido del 2 de diciembre de 2026.

- 10 guías explicativas nuevas: precios, fotos, textos, horarios, catálogo, primer negocio, coste, búsquedas locales, diseño y conexión.
- 10 localidades conservadas, con ejemplos de edición propios: Riaza, Segovia, Aranda de Duero, Sepúlveda, Cuéllar, El Espinar, La Granja, Ayllón, Pedraza y Soria.
- 4 páginas generales: inicio, servicio, proceso y contacto.
- 1 aviso legal en borrador y 2 alias históricos. Total: 27 HTML, de ellos 24 comerciales.
- Sin testimonios, puntuaciones ni maqueta de opiniones. Los ejemplos de uso están identificados como ilustrativos.

## Oferta y público

99,99 €, pago único, IVA incluido. Dominio y renovaciones aparte. Financiación posible en tres meses, con condiciones previas. Diseño posterior y ampliaciones con presupuesto. Las ediciones que hace el cliente en los contenidos preparados no llevan cuota mensual de Pymes Control ni cobro por edición. La asistencia de contenido encargada conserva sus condiciones anteriores; no equivale a editar por cuenta propia.

Enfoque prioritario: personas jóvenes que están construyendo pequeños negocios de barrio, pueblos o servicios online, desde la apertura hasta los primeros años. No hay requisito de edad. Atención desde Segovia y online, con cobertura comercial de Sierra de Madrid, Castilla y León y Castilla-La Mancha. No se inventan oficinas, cobertura de los clientes, liderazgo de mercado ni un estudio de demanda.

Diseño a medida, textos trabajados con el cliente, fotos reales preferentes y cinco a diez páginas como orientación según alcance acordado. La oferta básica no incluye cobro online, reservas automáticas ni existencias sincronizadas.

El servicio de edición es un piloto con conexión asistida. Ya hay pruebas de consulta, edición y publicación; la prueba de adjunto de imagen se completó en escritorio en diciembre. La disponibilidad en la cuenta y dispositivo de cada cliente se comprueba durante la entrega. No se anuncia un plugin público ni compatibilidad universal. No se promete primera posición en Google ni servicios externos gratuitos de por vida.

## Desarrollo

Sin dependencias de aplicación. Node.js para generar y probar.

```sh
node build-site.js
node --test tests/site.test.js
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
| lib/marketing.js | Cabecera, pie y oferta compartidos |
| content/legal.json | Datos del titular; no modificar sin instrucción |
| assets/css/venta.css | Identidad azul, cian, menta y blanco |
| generate-sitemap.js / site.config.json | Controles de indexación |

El formulario admite `?pagina=riaza` o `?guia=cambiar-fotos`, ignora identificadores desconocidos y prepara un borrador de correo. No envía mensajes ni cobra. El usuario abre su correo y confirma el envío allí.

Los comandos antiguos generate-nichos.js y generate-sitemap.js ejecutan la generación completa. lib/retiradas.js retira únicamente las 110 salidas antiguas enumeradas. Las pruebas trabajan en una copia temporal: validan enlaces, fragmentos, formulario, oferta, retirada, indexación y repetibilidad. No certifican resultados en Google.

## Publicación y buscadores

URL de revisión anterior a la conexión del dominio: https://pymescontrol.github.io/crea-tu-web-con-ia/

El titular ha comprado `erestuweb.com`. La configuración del dominio utiliza `baseUrl: "https://erestuweb.com/"` y el archivo `CNAME`, conservando `indexingEnabled: false`. Las 27 páginas llevan canonical del dominio y noindex; el sitemap sigue vacío. La asociación se tramita en GitHub Pages al incorporar el CNAME a `main`; para completar la conexión el titular debe editar los dos registros de DonDominio y deben comprobarse DNS y HTTPS. Noindex no hace privada la web. Véase `docs/conectar-erestuweb.md`.

Las localidades mantienen su revisión editorial pendiente. Sus fuentes documentales de octubre se conservan y no se presentan como una investigación comercial nueva. La revisión de lanzamiento y las condiciones del alojamiento siguen pendientes en docs/dominio-y-lanzamiento.md. El dominio fue comprado por el titular; no se ha cambiado de proveedor de alojamiento.

Cuando se acuerde activar la indexación tras revisar el lanzamiento:

- Sin indexación: 0 URLs.
- Indexación global, localidades pendientes: 13 URLs (3 generales y 10 guías).
- Con las diez localidades aprobadas con evidencia: 23 URLs.
- Contacto, aviso legal y alias quedan fuera.

El sitio comercial se publica por separado de la demo de clientes y del servicio de edición. Esta revisión no modifica ninguno de los plugins ni los permisos de sus repositorios.

