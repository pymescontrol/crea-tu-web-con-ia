# Conexión de erestuweb.com — estado del 3 de diciembre de 2026

Dirección: **https://erestuweb.com/**. Marca visible Pymes Control. Dominio comprado y validación ICANN completada según el titular.

## Configuración actual

| Registro en DonDominio | Nombre | Destino |
| --- | --- | --- |
| ANAME | erestuweb.com | pymescontrol.github.io |
| CNAME | www.erestuweb.com | pymescontrol.github.io |

El titular compartió ambos registros ya actualizados. Se mantienen los servidores DNS de DonDominio y el resto de registros. No añadir registros A además del ANAME ni apuntar el wildcard a GitHub.

La API de GitHub confirmó el 3 de diciembre: `cname: erestuweb.com`, publicación desde `main` raíz, `https_enforced: true` y certificado `approved` para erestuweb.com y www.erestuweb.com. La API indicó vencimiento el 2 de marzo de 2027. El último despliegue verificado antes de esta revisión corresponde a `a6175a2` y finalizó correctamente.

`CNAME` y `baseUrl` están en el repositorio. La web conserva noindex y sitemap vacío. Conectar el dominio no activa la indexación en Google.

## Límites de comprobación

El acceso HTTP directo al dominio y a github.io está bloqueado por la red de este entorno. No se ha podido comprobar desde aquí la respuesta pública ni las redirecciones después de los cambios; no se deduce de ello una caída. Las comprobaciones de navegador usan los archivos generados. El estado de GitHub se consulta mediante su API.

## Si cambia el alojamiento

Ver [alojamiento-estatico.md](alojamiento-estatico.md). Mantener `https://erestuweb.com/` conserva el dominio. Cloudflare Pages redirige las rutas .html a su equivalente sin extensión; la exportación específica adapta los enlaces y canonicals y ese comportamiento debe comprobarse durante el traslado. El registro del dominio puede seguir en DonDominio aunque cambien los DNS o el alojamiento. No copiar los destinos de GitHub al nuevo proveedor ni alterar registros de correo sin revisar la zona completa.

Primero probar el nuevo alojamiento, después coordinar dominio y DNS y verificar HTTPS. Conservar una configuración de vuelta atrás. No retirar la asociación del dominio de Pages dejando el DNS apuntando a un destino abandonado.
