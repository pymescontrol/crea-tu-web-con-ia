# Traslado de la web comercial a Cloudflare Pages — actualizado el 5 de diciembre de 2026

## Estado y separación de servicios

La cuenta existente de Cloudflare conserva el Worker `pymes-control-pruebas` y su base D1. Ya se creó el proyecto Pages separado **erestuweb-comercial**, conectado a `main` de este repositorio. La [copia provisional](https://erestuweb-comercial.pages.dev/) funciona. No se modificaron el Worker, D1, Auth0 ni la GitHub App del piloto. Los identificadores y las verificaciones están en [CONTINUIDAD.md](CONTINUIDAD.md).

El dominio comercial sigue apuntando al alojamiento anterior de GitHub Pages. **Falta migrar el dominio, no crear el proyecto Pages.** La publicación mediante GitHub quedó configurada; las siguientes versiones de `main` se construyen en Cloudflare sin iniciar sesión manualmente en su panel. La autorización del complemento administrativo de Cloudflare se comprueba por separado; no pedir claves por chat.

GitHub Pages limita el alojamiento gratuito de sitios principalmente orientados a transacciones comerciales. El repositorio puede permanecer en GitHub y Cloudflare servir la web. El plan Free de Workers figura en el resumen del titular; la facturación actual de la cuenta no se ha consultado. No contratar un plan de pago por defecto ni prometer gratuidad indefinida.

## Configuración guardada con integración Git

Se eligió **Pages con integración Git desde el principio**. No crear un duplicado mediante Direct Upload. La conexión oficial de Cloudflare a GitHub es independiente de la GitHub App del plugin y está limitada a este repositorio.

| Campo | Valor guardado |
| --- | --- |
| Proyecto | erestuweb-comercial |
| Repositorio | pymescontrol/crea-tu-web-con-ia |
| Rama de producción | main |
| Framework | None / ninguno |
| Directorio raíz | raíz del repositorio |
| Comando de construcción | node --test tests/site.test.js && node export-site.js --cloudflare-pages |
| Directorio de salida | dist |
| Versión de Node | NODE_VERSION=22 en producción y previews |

No se necesitan claves del plugin, Functions, D1, Auth0 ni su wrangler.json. No activar analítica o funciones adicionales sin revisar su efecto en privacidad.

## Exportación preparada y diferencias de URLs

```sh
node export-site.js --cloudflare-pages
```

La salida `dist/` contiene 29 páginas y un 404, recursos públicos, robots, sitemap y `_headers`. Excluye código fuente, documentación interna, configuración, Git y CNAME. La política de privacidad de esta salida identifica Cloudflare; la generación normal que todavía sirve GitHub mantiene GitHub Pages.

Cloudflare Pages redirige automáticamente `/contacto.html` a `/contacto`. La exportación específica adapta enlaces, canonical, og:url, sitemap y alias a URLs sin extensión, conservando consultas y fragmentos. Los archivos siguen llamándose .html porque así los sirve Pages. El dominio se conserva; las rutas antiguas con extensión deberán redirigir a su equivalente. No crear una redirección inversa hacia .html.

Mientras `indexingEnabled` sea false, `_headers` añade noindex a todas las rutas. Incluso cuando se active la web principal, se conservan reglas noindex para el dominio de producción pages.dev y sus previews. Mantener el dominio propio como canonical. El sitemap sigue vacío durante esta revisión.

La exportación genérica `node export-site.js` conserva el comportamiento anterior para otros alojamientos. El ZIP preparado para Cloudflare es una copia de revisión, no una indicación para crear el proyecto por Direct Upload.

## Probar antes de cambiar el dominio

1. Crear el proyecto y dejar terminar el despliegue. Anotar la URL pages.dev que asigne Cloudflare; no inventarla.
2. Verificar páginas generales, guías, localidades, recursos y formulario sin enviar consultas de prueba. Comprobar el 404 real de una ruta inexistente.
3. Verificar redirecciones de .html, canonical sin extensión, consultas y fragmentos; probar las diez descargas.
4. Confirmar noindex en HTML y cabeceras, sitemap vacío y ausencia de fuentes/documentos internos en el alojamiento.

Comprobado el 5 de diciembre: 15 tests locales correctos, 30 páginas y 4 recursos públicos responden; noindex en HTML y cabeceras, sitemap vacío, 404 real, fuentes no expuestas y redirección de contacto conservando consulta. También se probó el formulario sin enviar mensajes. Repetir las comprobaciones pertinentes tras futuros cambios; el procedimiento reproducible está en `scripts/verify-publication.mjs`.

## Conectar erestuweb.com conservando DonDominio como registrador

Para el dominio raíz sin www, Pages requiere una zona en la misma cuenta Cloudflare y delegación de servidores DNS a Cloudflare. Cambiar solo el ANAME de DonDominio no basta. El resumen del otro chat se completa con esta condición.

1. Obtener la zona DNS actual completa en DonDominio, incluyendo MX, TXT de SPF/DKIM/DMARC y los hosts de correo que se utilicen. La lista compartida en diciembre es una referencia histórica, no una copia actual verificada.
2. Consultar si DNSSEC está activo y existen registros DS. Si está activo, seguir el procedimiento oficial de migración antes de cambiar los servidores; no reutilizar DS anteriores con una zona diferente.
3. Crear la zona e inspeccionar los registros importados. Mantener los hosts de correo en DNS-only. Conservar durante la transición los destinos actuales de GitHub hasta coordinar el corte.
4. Asociar el dominio y www desde Pages y realizar la delegación/registros según los valores realmente asignados. No inventar nombres de servidor ni crear únicamente un CNAME sin la asociación del dominio.
5. Configurar la redirección de www a `https://erestuweb.com`, conservando ruta y consulta, mediante una regla del dominio. Asociar ambos nombres al proyecto no garantiza esa redirección; `_redirects` no admite reglas basadas en otro dominio.
6. Verificar propagación, certificado, HTTPS, redirecciones, rutas antiguas, formulario, 404 y correo. Revisar DNSSEC y activarlo correctamente en la nueva configuración cuando corresponda.

No se ha cambiado ningún servidor DNS desde este chat.

## Vuelta atrás y cierre

Conservar el despliegue de GitHub y su asociación del dominio durante la comprobación inicial. Si se necesita volver, restaurar los registros hacia GitHub en el DNS activo; restaurar nameservers es una operación distinta, con sus tiempos y comprobaciones DNSSEC. No liberar una asociación mientras sigan existiendo DNS apuntando a ella.

Tras el primer despliegue de producción correcto en Pages, las siguientes versiones pueden volver a otro despliegue de producción anterior que continúe disponible. Las previews no sirven como destino de rollback de producción.

Retirar la publicación anterior cuando el corte esté comprobado. Mantener noindex hasta decidir el lanzamiento e iniciar Search Console en el dominio definitivo. No se garantiza fecha de indexación ni posición.

## Fuentes oficiales consultadas

Documentación Cloudflare leída en el repositorio oficial `cloudflare/cloudflare-docs`, rama production, el 4 de diciembre de 2026:

- [Integración Git](https://developers.cloudflare.com/pages/configuration/git-integration/) y [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/).
- [Rutas de Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) y [cabeceras](https://developers.cloudflare.com/pages/configuration/headers/).
- [Dominios personalizados](https://developers.cloudflare.com/pages/configuration/custom-domains/) y [redirecciones](https://developers.cloudflare.com/pages/configuration/redirects/).
- [Servidores DNS y DNSSEC](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/).
- [Rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/).

El 3 de diciembre se consultaron también los [límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) y los [precios de recursos estáticos de Pages](https://developers.cloudflare.com/pages/functions/pricing/). No se ha revisado la facturación de la cuenta desde este chat.

