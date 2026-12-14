# Continuidad de EresTuWeb — actualizado el 6 de diciembre de 2026

Este documento permite continuar desde otra conversación o entorno sin recuperar el historial anterior. No contiene credenciales. Tener el documento no concede acceso: el nuevo chat debe disponer de las conexiones autorizadas de la misma cuenta.

## 1. Fuente y alojamientos separados

| Componente | Ubicación y estado comprobado |
| --- | --- |
| Fuentes de la web comercial | [pymescontrol/crea-tu-web-con-ia](https://github.com/pymescontrol/crea-tu-web-con-ia), rama `main`. Usar siempre su HEAD actual. |
| Cloudflare Pages comercial | Proyecto **erestuweb-comercial**, creado con integración Git. [Web provisional](https://erestuweb-comercial.pages.dev/). |
| Dominio comercial | `erestuweb.com`, todavía servido por la configuración anterior de GitHub Pages/DonDominio. No se han cambiado DNS ni conectado el dominio a Pages en esta operación. |
| Servidor del plugin | Worker **pymes-control-pruebas**. Independiente de este repositorio y de Pages. |
| Demo del cliente | [pymes-control-web-demo](https://github.com/pymescontrol/pymes-control-web-demo), publicada en [GitHub Pages](https://pymescontrol.github.io/pymes-control-web-demo/). |
| Respaldo privado del servidor | [pymes-control-pruebas/server](https://github.com/pymescontrol/pymes-control-pruebas/tree/main/server), rama `main`, commit inicial del respaldo `fd14c2cc7db32896608f6a2d883485221b535443`. No despliega automáticamente. |

Cuenta Cloudflare existente: `4ba0e80b40668f72c053d6b6d62f4cc8`. [Panel del proyecto comercial](https://dash.cloudflare.com/4ba0e80b40668f72c053d6b6d62f4cc8/pages/view/erestuweb-comercial). Se ha utilizado Pages sin contratar plan de pago ni añadir tarjeta. La facturación completa no se ha auditado en esta operación; no prometer servicios externos gratuitos para siempre.

## 2. Publicación automática configurada

| Ajuste | Valor guardado |
| --- | --- |
| Repositorio Git | `pymescontrol/crea-tu-web-con-ia` |
| Rama de producción | `main` |
| Framework | `None` |
| Directorio raíz | Raíz del repositorio |
| Comando | `node --test tests/site.test.js && node export-site.js --cloudflare-pages` |
| Salida | `dist` |
| Variable de construcción | `NODE_VERSION=22`, producción y previews |
| Publicación automática | Activada, comprobada en el panel |
| Indexación | `site.config.json`: `indexingEnabled=false` |
| Dominio canonical | `https://erestuweb.com/` |

La aplicación oficial **Cloudflare Workers and Pages**, instalación GitHub `189104592`, se autorizó únicamente para este repositorio. Sus permisos estándar incluyen lectura de metadatos y lectura/escritura de administración, comprobaciones, código, despliegues y pull requests. No se autorizó para todos los repositorios. Es diferente de la GitHub App de edición del plugin.

El primer despliegue correcto utilizó el commit `a530f31f6ff660b77c791f539704f3abef6abab6`. ID: `a6da3788-0eb2-4a3c-a644-a6b4c16d88c5`; [copia de ese despliegue](https://a6da3788.erestuweb-comercial.pages.dev/). GitHub registró la comprobación **Cloudflare Pages: success**.

La publicación automática tras un commit posterior quedó comprobada: `da24cf81e7b967a11cf4efda67ad474002d7eac2` activó Cloudflare sin intervención manual en su panel. Check `145638184770`, resultado `completed / success`, despliegue `e4e4d4c6-f1c4-490a-8b3b-495f4ccc1cb6`, [copia publicada](https://e4e4d4c6.erestuweb-comercial.pages.dev/). Antes de anunciar futuras versiones, consultar la comprobación del commit exacto; no repetir todas las pruebas ya superadas si no hay cambios que lo justifiquen.

## 3. Cómo continuar desde otro chat

1. Utilizar la misma cuenta de ChatGPT/Codex. Habilitar la conexión GitHub para este repositorio. La lectura y escritura están comprobadas en la conexión de esta cuenta, pero cada chat debe tener la herramienta disponible.
2. Para trabajar desde el móvil sin el portátil, elegir el entorno guardado **Pymes Control** en la nube, asociado a este repositorio y `main`. Su existencia y estado ejecutable se comprobaron; no confundirlo con el proyecto local de nombre parecido.
3. Pedir: «Continúa `pymescontrol/crea-tu-web-con-ia` desde la última versión de `main`. Lee `AGENTS.md` y `docs/CONTINUIDAD.md`. Mantén noindex y no cambies el plugin ni DNS». No hace falta copiar la conversación original.
4. Recuperar las fuentes mediante el acceso autorizado de GitHub; modificar la fuente correspondiente, regenerar, probar y revisar el cambio. Publicar el commit autorizado. Cloudflare realizará la construcción.
5. Para cambios de la web comercial no se requiere una contraseña de Cloudflare en el chat. La integración Git realiza la publicación. Una revocación, expiración o política del proveedor puede exigir renovar una conexión; ningún documento elimina esa comprobación.

El GitHub MCP de esta sesión accede al repositorio comercial, pero devolvió 404 al intentar leer el repositorio privado del servidor. GitHub CLI sí pudo guardar ese respaldo con la autorización existente en el portátil. **El 6 de diciembre, otro chat independiente también recibió 404 con la conexión GitHub al leer ese respaldo privado**. Si hace falta trabajar allí, autorizar solo ese repositorio en la conexión/entorno correspondiente; no dar acceso global.

## 4. Administración de Cloudflare desde ChatGPT

Se creó el complemento privado [Cloudflare — EresTuWeb](https://chatgpt.com/plugins/plugins_6b12ff9791988191bb75f9b127a23d3a), versión `0.1.0`, ID `plugins_6b12ff9791988191bb75f9b127a23d3a`, release `pluginrel_6b12ff98e9048191844246a0258ef658`.

Conecta al [servidor MCP oficial de Cloudflare](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/) mediante `https://mcp.cloudflare.com/mcp` y OAuth. La configuración sin secretos se guarda en `integrations/cloudflare-admin/`. No crear otro duplicado.

**Pendiente de activación y verificación:** no aparecen herramientas de Cloudflare en este chat. La consulta de permisos con el ID del paquete devuelve `not_installed`, pero no se ha identificado una conexión App independiente que permita comprobar OAuth. El propietario sí confirmó que ve la ficha del complemento con «Ajustes» y «Probar ahora». La creación del paquete no equivale a conectar la cuenta: falta probarlo y completar, si se solicita, el consentimiento oficial con permisos mínimos. No afirmar que quedó conectado ni guardar credenciales localmente como sustituto.

Tras conectar, verificar identidad, cuenta y lectura del proyecto `erestuweb-comercial`. Solicitar únicamente los permisos necesarios para Pages. No conceder acceso total por defecto ni tocar Worker/D1/Auth0/DNS para una publicación comercial. Registrar el resultado real y probar la misma conexión desde un chat nuevo. Mantener la autorización en la conexión protegida de la cuenta; no exportar tokens de OAuth.

## 5. Flujo de publicación y recuperación

```sh
node build-site.js
node --test tests/site.test.js
node export-site.js --cloudflare-pages
# Tras el despliegue, solo lecturas HTTP:
node scripts/verify-publication.mjs https://erestuweb-comercial.pages.dev
```

La comprobación HTTP está diseñada para esta fase con noindex; no desactivar la protección para hacerla pasar. Valida 30 páginas, recursos, canonical, cabeceras/HTML noindex, redirección de `.html` conservando consulta, ausencia de fuentes expuestas, 404, sitemap vacío y alojamiento correcto en la privacidad.

Editar las fuentes documentadas en README. La exportación específica de Pages transforma rutas a URLs sin extensión y conserva noindex también para previews. `dist/` excluye configuración, documentación interna, código, CNAME y datos de desarrollo. No subir la carpeta de trabajo completa.

Si una construcción falla, revisar la comprobación Cloudflare Pages y sus logs; el despliegue anterior no debe sustituirse por uno fallido. Para revertir contenido, crear un commit de reversión del cambio concreto, sin reescribir `main` ni sobrescribir cambios ajenos. El rollback desde Pages requiere un despliegue de producción anterior que continúe disponible y acceso autorizado al panel/conector. No tocar el plugin para corregir esta web.

La migración del dominio es una tarea separada: seguir `docs/alojamiento-estatico.md`, revisar DNS completos y correo, DNSSEC, zona y nameservers reales, asociación de dominios y HTTPS. Mantener el sitio anterior durante la comprobación y evitar DNS huérfanos. El dominio no se migra automáticamente al crear Pages.

## 6. Plugin y datos de clientes conservados

- Servidor: `https://pymes-control-pruebas.7davidmesias7.workers.dev`.
- MCP: `https://pymes-control-pruebas.7davidmesias7.workers.dev/mcp`.
- El 5 de diciembre, `/health` respondió versión `0.2.3`, estado `ok`, escritura global habilitada. No se modificó el Worker.
- D1: `pymes-control-pruebas-db`. Auth0 e identidades de clientes conservados. No se copiaron datos de clientes a Git.
- Fuentes 0.2.3 respaldadas en repositorio privado. Leer allí `server/CONTINUIDAD.md` antes de intervenir: el `wrangler.json` local tiene escritura desactivada de forma deliberada y no representa las variables activas. No desplegarlo a ciegas.
- La clave GitHub ya guardada como secreto del Worker no se ha leído, trasladado ni publicado. No se necesita para publicar la web comercial.
- Los plugins privados originales y la demo no se modifican por esta operación. El complemento de administración de Cloudflare es solo para el propietario.

## 7. Comprobaciones y tareas pendientes

Comprobado:

- Acceso de GitHub a este repositorio y última versión de `main` al preparar el despliegue.
- 15 pruebas locales de la versión `a530f31` superadas y exportación específica de Pages correcta.
- Primer despliegue y dirección provisional reales; publicación automática activa y comprobada con el commit posterior `da24cf81e7b967a11cf4efda67ad474002d7eac2`.
- HTTP del 5 de diciembre de 2026: 30 páginas y 4 recursos correctos; noindex en HTML/cabeceras; sitemap vacío; rutas internas privadas no servidas; redirección de contacto conserva consulta; privacidad identifica Cloudflare.
- Formulario probado en el navegador: prepara el enlace de WhatsApp y avisa que no se ha enviado. No se enviaron mensajes.
- Servidor del plugin responde sano; respaldo privado de su código realizado sin despliegue.

Pendiente:

- Activar OAuth del complemento administrativo y comprobar las herramientas desde otro chat.
- Comprobar acceso al respaldo privado del servidor desde la conexión/entorno reutilizable.
- Completar la prueba de Cloudflare cuando exista la conexión autenticada. El chat independiente ya verificó lectura comercial y estado del despliegue, pero no dispone de herramientas de Cloudflare.
- Revisar en Search Console la indexación efectiva tras el lanzamiento (véase la última sección).
- No existe una autorización persistente nueva de administración Auth0 en este trabajo. Su panel y el acceso individual del cliente no son lo mismo.

## 8. Comprobación independiente del 6 de diciembre

Se abrió el chat de verificación `01a24b0c-1635-7460-9f81-5f4a84225a83`, sin el historial original, sin navegador, sin credenciales locales y sin archivos de otro chat. Mediante GitHub pudo leer HEAD `da24cf81e7b967a11cf4efda67ad474002d7eac2`, `AGENTS.md`, este documento y la comprobación Cloudflare Pages correcta del commit.

La lectura del respaldo privado devolvió 404 y no aparecieron herramientas administrativas de Cloudflare. El propietario también probó el complemento en otro chat y obtuvo el mismo resultado de herramientas ausentes. No confundir la ficha visible del complemento con una conexión OAuth efectiva. El paquete contiene el servidor remoto, pero no se ha verificado su registro como conexión alojada de ChatGPT. El siguiente paso es completar ese registro/autorización oficial; la configuración local de Codex no resuelve por sí sola el uso desde móvil/nube.

El navegador compartido seguía en la cuenta de cliente de pruebas y el cambio a la cuenta del propietario no se confirmó. Resolver ese acceso antes de configurar conexiones; no crear el complemento administrativo en la cuenta del cliente. El bloqueo del navegador es independiente de la prueba de herramientas ausentes.

El chat independiente se ejecutó en un anfitrión local con conexiones remotas: acredita recuperación desde otro chat, **no** una ejecución completa con el portátil apagado. El entorno de nube guardado queda disponible, pero esa comprobación completa sigue pendiente.

No se garantiza que cualquier chat, cuenta o dispositivo reciba herramientas automáticamente ni que los proveedores nunca pidan reautenticación. La continuidad del código, la publicación Git y el acceso OAuth son tres comprobaciones distintas.

## Traslado y lanzamiento del 12 de diciembre de 2026

- `https://erestuweb.com/` pasó de GitHub Pages al proyecto gratuito Cloudflare Pages `erestuweb-comercial`, con despliegue automático desde `main`. Se mantiene DonDominio como registrador. No se desconectó el despliegue anterior durante el corte.
- Se cotejó la zona DNS antes de delegar a `albert.ns.cloudflare.com` y `rachel.ns.cloudflare.com`; se añadió el CNAME de `bbdd` que faltaba y no había DS ni MX. Se conservaron SPF, comodín y destinos de correo y FTP. No se cambiaron el Worker, D1 ni Auth0.
- Se asociaron ambos nombres al proyecto. HTTPS devuelve 200 en el dominio principal; `www` devuelve 301, por HTTP y HTTPS, conservando ruta y consulta. Las páginas principales, CSS, canonical y 404 se comprobaron en producción. El formulario preparó la consulta sin enviar ningún mensaje.
- Tras verificar el dominio, se habilitó indexación en el commit `a48fa895dedcc7be1f09ed990ba3a6a43de9228a`. El dominio publicado entrega `index, follow` en la portada; el subdominio de Pages sigue entregando `X-Robots-Tag: noindex, follow`. El sitemap devuelve 200 con 23 URL del dominio principal.
- Search Console verificó la propiedad mediante un TXT independiente y leyó el sitemap con estado «Correcto»: 23 páginas descubiertas. Descubiertas no significa indexadas. La inclusión en los resultados queda pendiente de Google.

## Marca comercial del 14 de diciembre de 2026

- La web comercial pasa a mostrar EresTuWeb en navegación, textos, guías, páginas locales y metadatos. «Complemento de edición» describe la conexión de ChatGPT sin cambiar su nombre interno, sus permisos ni sus servicios.
- Se actualizan las fuentes que usa Cloudflare Pages; no cambian la oferta, el titular legal, la configuración, los 23 enlaces del sitemap ni la indexación ya autorizada. Pruebas locales: 15 correctas.

- La portada explica el dictado o texto con un precio antes/después, la activación por enlace y la ayuda a petición para cambios grandes. Solo se cambian textos y presentación; no cambia el alta real ni las conexiones.
