# Preparación de alojamiento estático — 3 de diciembre de 2026

## Motivo y estado

GitHub guarda el código y GitHub Pages sirve actualmente la web. La [documentación oficial de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) limita su uso como alojamiento gratuito de negocios online y sitios dirigidos principalmente a facilitar transacciones comerciales o SaaS. Esta web capta encargos de creación web; no se da el punto por resuelto por carecer de carrito.

Se ha preparado una copia portable; **no se ha migrado la web ni elegido una cuenta de destino**. Falta que el titular indique si dispone de Cloudflare o Netlify y facilite acceso mediante la autorización oficial del servicio, nunca mediante contraseñas en el chat.

## Paquete preparado

```sh
node export-site.js
```

Salida: `dist/`. Contiene solo HTML, recursos públicos, robots, sitemap, una página 404 y la cabecera noindex mientras esté desactivada la indexación. Excluye Git, fuentes, configuración interna, documentación y CNAME de Pages. La carpeta se regenera y no se versiona.

Para integración Git en un alojamiento compatible: comando de construcción `node export-site.js`, directorio de publicación `dist`. El repositorio y las rutas de la web se conservan. Una alternativa de carga manual debe recibir el contenido de dist, sin añadir un nivel de carpeta alrededor.

## Opción preparada: Cloudflare Pages

Su documentación indica que las solicitudes de recursos estáticos son gratuitas e ilimitadas tanto en planes gratuitos como de pago; esto no convierte todas sus funciones o servicios futuros en gratuitos. Antes de activar la cuenta se revisan los términos y límites del plan aplicables al proyecto, sin contratar prestaciones de pago por defecto.

Para usar **erestuweb.com**, sin www, Pages requiere una zona en la misma cuenta de Cloudflare y delegar los servidores DNS a Cloudflare. No basta con sustituir el ANAME de DonDominio por un destino pages.dev. Un subdominio como www permite DNS externo, pero no se cambiará el dominio principal solo para evitar ese paso.

Secuencia de traslado una vez elegida la cuenta:

1. Crear el proyecto e importar el repositorio autorizado o cargar dist. Mantener noindex durante la prueba.
2. Comprobar en el destino de revisión las 29 páginas y el 404, recursos, formulario, enlaces y rutas. No indexar la dirección de revisión.
3. Exportar o copiar la zona DNS completa desde DonDominio. Revisar especialmente MX, SPF, otros TXT y todos los registros que se utilicen para correo. La importación automática debe contrastarse, no darse por completa.
4. Añadir erestuweb.com a la cuenta y revisar la zona antes de cambiar los servidores DNS. Mantener los destinos actuales de GitHub durante la transición si todavía no se ha asociado Pages.
5. Asociar el dominio y www desde el panel de Pages y coordinar los cambios DNS que indique el proveedor. No inventar los servidores asignados ni crear únicamente un CNAME sin la asociación de dominio.
6. Verificar resolución, HTTPS, redirección de www y rutas, formularios y 404 reales en el dominio. Conservar los destinos anteriores para poder volver atrás mientras se verifica.
7. Actualizar la política de privacidad para identificar el alojamiento efectivo. Retirar la publicación anterior solo cuando la transición esté comprobada y no queden DNS apuntando a una asociación liberada.

No se ha cambiado ningún servidor DNS desde esta tarea. DonDominio puede seguir siendo el registrador.

## Fuentes consultadas el 3 de diciembre de 2026

- [Límites de GitHub Pages](https://github.com/github/docs/blob/main/content/pages/getting-started-with-github-pages/github-pages-limits.md).
- [Precios de recursos estáticos de Pages](https://developers.cloudflare.com/pages/functions/pricing/), leído en el repositorio oficial cloudflare/cloudflare-docs, rama production.
- [Dominios personalizados de Pages](https://developers.cloudflare.com/pages/configuration/custom-domains/), leído en el mismo repositorio oficial.

La documentación de Netlify no se pudo consultar por la restricción de red. No se atribuye una verificación de sus condiciones o límites a esta revisión.
