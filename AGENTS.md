# Continuidad de EresTuWeb

Leer `docs/CONTINUIDAD.md` antes de modificar o publicar. Usar la última versión de `main` de `pymescontrol/crea-tu-web-con-ia`; una carpeta local antigua no es la fuente actual.

- Este repositorio contiene la web comercial. El Worker del plugin, D1, Auth0 y la demo son servicios separados.
- Editar fuentes y ejecutar `node build-site.js`; comprobar `node --test tests/site.test.js`.
- Pages construye `node --test tests/site.test.js && node export-site.js --cloudflare-pages`, publica `dist/` y usa `NODE_VERSION=22`.
- Mantener `indexingEnabled=false`. No modificar DNS, activar indexación, añadir planes de pago ni ampliar accesos sin autorización específica.
- Las publicaciones de `main` activan Cloudflare Pages. Revisar el commit desplegado y su resultado antes de anunciar éxito. `dist/` no se versiona.
- No guardar contraseñas, tokens, cookies, claves, archivos `.env` o bases de clientes en Git. Las conexiones pertenecen a la cuenta/entorno, no a una conversación.
- No cambiar el servidor del plugin para publicar esta web. Su respaldo es privado y está referenciado en el documento de continuidad.
- Mantener ese documento al día con hechos comprobados y pendientes; no transformar una preparación en una afirmación de despliegue o autorización.
