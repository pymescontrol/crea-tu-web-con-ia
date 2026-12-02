# Conexión de erestuweb.com

El titular confirma que ha comprado el dominio. Dirección prevista: **https://erestuweb.com/**, sin el nombre del repositorio en la ruta. Se conserva la marca visible Pymes Control; no se ha pedido cambiarla.

## Estado comprobado

- Código actualizado sobre `9885aa7`, con 27 páginas HTML y las diez guías nuevas. No restaurar la maqueta de testimonios eliminada.
- Pages sirve `main`, carpeta raíz. Antes de esta activación, la API confirmó el despliegue correcto de `9885aa7` sin dominio personalizado (`cname: null`).
- La rama `codex/conectar-erestuweb` contiene `CNAME`, `baseUrl` y HTML regenerado para el dominio. `indexingEnabled` sigue en `false`, las localidades conservan su revisión pendiente y el sitemap sigue vacío.
- El titular ha confirmado la verificación ICANN y ha facilitado la zona DNS de DonDominio. La raíz tiene un ANAME al parking y `www` un CNAME al mismo parking; se preparan los dos cambios indicados abajo. El titular realiza estos cambios desde su panel.
- La incorporación de CNAME a `main` inicia la asociación en Pages. Su resultado debe comprobarse mediante API. Todavía no se ha confirmado DNS ni certificado; no dar el dominio por operativo. El entorno bloqueó las consultas directas, lo que no demuestra una caída real.

## Cambios elegidos para la zona existente de DonDominio

Confirmados en la [documentación oficial de GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), leída desde su repositorio oficial el 2 de diciembre de 2026.

| Tipo | Nombre | Destino |
| --- | --- | --- |
| ANAME | erestuweb.com | pymescontrol.github.io |
| CNAME | www.erestuweb.com | pymescontrol.github.io |

Editar los dos registros existentes, sustituyendo `parkingsrv0.dondominio.com` por el destino de la tabla y conservando sus tipos. No añadir los cuatro A además del ANAME. El destino no lleva HTTPS, barra ni nombre del repositorio; un punto final DNS es válido. Conservar el resto de registros: TXT SPF, correo, ftp, bbdd y el wildcard de parking. No apuntar el wildcard a GitHub. Mantener `ns1.dondominio.com` y `ns2.dondominio.com`.

## Activación coordinada

1. Identificar dónde se gestiona el DNS y disponer del acceso del titular. No pedir contraseñas ni códigos en el chat.
2. Revisar la opción de verificación del dominio en la cuenta de GitHub y añadir su TXT cuando corresponda; el valor se obtiene de GitHub, no se inventa. Esta verificación es distinta de Search Console.
3. Coordinar la asociación de `erestuweb.com` en Pages y los registros DNS anteriores. La guía oficial asocia el dominio en Pages antes de apuntar el DNS. Hacer ambos pasos en la misma intervención: activar el `CNAME` puede redirigir la URL `github.io` mientras el dominio todavía está propagándose.
4. Integrar esta rama cuando se pueda completar la conexión; comprobar que `main` conserva la última versión de la web. Para esta publicación desde rama, Pages utiliza el `CNAME` de la raíz. Confirmar la asociación mediante los ajustes o API de Pages, sin asumir que una subida basta.
5. Esperar las comprobaciones DNS y la emisión del certificado. Confirmar HTTPS antes de anunciar el enlace como operativo. No desactivar la verificación TLS para probarlo.
6. Comprobar respuestas, navegación, CSS, formulario, canonical, noindex y redirección de `www` en el dominio real. Verificar que la dirección antigua redirige manteniendo las rutas.
7. Abordar la revisión de lanzamiento y Search Console por separado. Conectar el dominio no autoriza a quitar noindex ni a aprobar automáticamente las páginas locales.

Los cambios DNS pueden tardar en propagarse. El estado preparado de esta rama no es una confirmación de conexión ni de publicación en el nuevo dominio.
