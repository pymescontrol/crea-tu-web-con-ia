# Estado del lanzamiento — 3 de diciembre de 2026

La web utiliza **https://erestuweb.com/** y conserva la marca Pymes Control. Esta revisión sustituye los estados históricos de dominio sin comprar o sin conectar; esos estados siguen en el historial Git.

## Completado

- Compra y validación ICANN comunicadas por el titular. ANAME raíz y CNAME de www hacia `pymescontrol.github.io`, según la zona que compartió.
- API de GitHub: dominio asociado, publicación desde `main` raíz, HTTPS obligatorio y certificado aprobado para raíz y www, con caducidad indicada el 2 de marzo de 2027.
- 29 HTML: diez localidades, diez guías, cuatro generales, tres legales y dos alias. Sin reseñas ficticias.
- Precio único de 99,99 €, IVA incluido; financiación retirada. Asistencia y gastos externos definidos en condiciones.
- Nombre público solicitado, NIF y domicilio incorporados. Teléfono y WhatsApp confirmados; correo existente conservado para contacto legal.
- Privacidad y condiciones enlazadas desde todas las páginas. Formulario de WhatsApp protegido ante ausencia o fallo de JavaScript.
- Revisión editorial de diez páginas documentada en [revision-local-2026-12-03.md](revision-local-2026-12-03.md). Cada una aporta una ficha distinta. Las fuentes externas registradas son de octubre; no se atribuye una comprobación nueva de ellas a diciembre.
- Exportación portable mediante `node export-site.js`, que excluye fuentes y documentos internos.

## Pendiente antes de cerrar el lanzamiento comercial

1. Alojamiento compatible con la finalidad comercial. Las restricciones de GitHub Pages siguen pendientes de resolver; procedimiento preparado en [alojamiento-estatico.md](alojamiento-estatico.md). El 4 de diciembre el titular confirmó su cuenta Cloudflare del plugin. Se ha preparado un modo de exportación específico para un proyecto Pages comercial separado; no se ha cambiado de proveedor.
2. El titular confirma que todavía no está dado de alta. Resolver las obligaciones de inicio de actividad y facturación aplicables, y revisar la coincidencia del nombre solicitado con la identificación fiscal completa. La web no acredita un alta ni una revisión profesional de cumplimiento.
3. Comprobar el sitio en el dominio tras el despliegue o traslado: recursos, enlaces, contacto, respuestas 404, certificado y redirecciones conservando rutas. El entorno bloquea el acceso HTTP directo al dominio; ese bloqueo no demuestra una caída. Las comprobaciones de navegador se realizan sobre los mismos archivos generados, no sobre el dominio público.
4. Acordar la activación de indexación. Verificar la propiedad en Search Console con la cuenta del titular, enviar sitemap y solicitar revisión de URLs principales. Google decide rastreo, indexación y posiciones.

## Controles de buscadores

`site.config.json`: `baseUrl: "https://erestuweb.com/"`, `indexingEnabled: false`. Las 29 páginas tienen noindex; el sitemap está vacío. El archivo robots permite rastrear para leer noindex. Noindex no hace privada la web.

- Estado actual: 0 URLs en el sitemap.
- Si se activa la opción global con localidades pendientes: 13 URLs (3 generales y 10 guías).
- Con la aprobación editorial actual de las diez localidades y la opción global activada: 23 URLs.
- Contacto, tres páginas legales y dos alias permanecen fuera.

Las pruebas comprueban comportamiento técnico y consistencia; no certifican el cumplimiento de todas las políticas de Google. Antes de ampliar ciudades, estudiar utilidad e intención; no multiplicar la misma página cambiando nombres.

El trabajo de esta revisión se limita a la web comercial; no modifica el plugin.
