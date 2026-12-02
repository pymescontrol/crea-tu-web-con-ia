# Conexión preparada de erestuweb.com

El titular confirma que ha comprado el dominio. Dirección prevista: **https://erestuweb.com/**, sin el nombre del repositorio en la ruta. Se conserva la marca visible Pymes Control; no se ha pedido cambiarla.

## Estado comprobado

- Código actualizado sobre `9885aa7`, con 27 páginas HTML y las diez guías nuevas. No restaurar la maqueta de testimonios eliminada.
- Pages sirve `main`, carpeta raíz. GitHub informa de despliegue correcto y de que aún no tiene dominio personalizado (`cname: null`).
- La rama `codex/conectar-erestuweb` contiene `CNAME`, `baseUrl` y HTML regenerado para el dominio. `indexingEnabled` sigue en `false`, las localidades conservan su revisión pendiente y el sitemap sigue vacío.
- No se ha modificado el DNS, asociado el dominio en Pages ni comprobado su certificado. El entorno bloqueó las consultas directas; eso no demuestra que el dominio esté caído o mal configurado.

## Registros que necesita GitHub Pages

Confirmados en la [documentación oficial de GitHub](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site), leída desde su repositorio oficial el 2 de diciembre de 2026.

| Tipo | Nombre | Destino |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | pymescontrol.github.io |

`@` representa `erestuweb.com`. El destino de `www` no lleva HTTPS, barra ni nombre del repositorio. Antes de aplicar estos registros, identificar el proveedor DNS y leer los registros actuales. Conservar los registros de correo y las verificaciones existentes. Si hay registros de aparcamiento o IPv6 para otro alojamiento en esos nombres, revisar sus conflictos en esa misma operación.

## Activación coordinada

1. Identificar dónde se gestiona el DNS y disponer del acceso del titular. No pedir contraseñas ni códigos en el chat.
2. Revisar la opción de verificación del dominio en la cuenta de GitHub y añadir su TXT cuando corresponda; el valor se obtiene de GitHub, no se inventa. Esta verificación es distinta de Search Console.
3. Coordinar la asociación de `erestuweb.com` en Pages y los registros DNS anteriores. La guía oficial asocia el dominio en Pages antes de apuntar el DNS. Hacer ambos pasos en la misma intervención: activar el `CNAME` puede redirigir la URL `github.io` mientras el dominio todavía está propagándose.
4. Integrar esta rama cuando se pueda completar la conexión; comprobar que `main` conserva la última versión de la web. Para esta publicación desde rama, Pages utiliza el `CNAME` de la raíz. Confirmar la asociación mediante los ajustes o API de Pages, sin asumir que una subida basta.
5. Esperar las comprobaciones DNS y la emisión del certificado. Confirmar HTTPS antes de anunciar el enlace como operativo. No desactivar la verificación TLS para probarlo.
6. Comprobar respuestas, navegación, CSS, formulario, canonical, noindex y redirección de `www` en el dominio real. Verificar que la dirección antigua redirige manteniendo las rutas.
7. Abordar la revisión de lanzamiento y Search Console por separado. Conectar el dominio no autoriza a quitar noindex ni a aprobar automáticamente las páginas locales.

Los cambios DNS pueden tardar en propagarse. El estado preparado de esta rama no es una confirmación de conexión ni de publicación en el nuevo dominio.
