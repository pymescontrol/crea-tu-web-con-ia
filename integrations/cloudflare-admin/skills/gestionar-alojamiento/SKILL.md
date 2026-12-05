---
name: gestionar-alojamiento
description: Consultar o administrar el alojamiento Cloudflare de EresTuWeb solicitado por su propietario, con OAuth y permisos limitados.
---

# Alojamiento de EresTuWeb

Conexión privada del propietario al servidor oficial https://mcp.cloudflare.com/mcp.
No es la aplicación que usan los clientes para editar sus webs.

Antes de trabajar, leer la última versión de main de pymescontrol/crea-tu-web-con-ia, en particular docs/CONTINUIDAD.md. La configuración guardada no concede acceso: comprobar las herramientas realmente disponibles y la identidad/cuenta autorizada.

Descubrir las herramientas y esquemas reales. La documentación oficial describe search, execute, docs y whoami; no inventar argumentos si las herramientas conectadas difieren. Limitar resultados a los campos necesarios. Comprobar el proyecto Pages erestuweb-comercial y el commit desplegado. No crear un duplicado si ya existe.

Usar autorización OAuth del host. No copiar tokens, cookies, claves privadas o contraseñas a chats, archivos del plugin o repositorios. No extraer sesiones del navegador. Solicitar solo los permisos necesarios para la tarea, limitados a la cuenta autorizada; no aceptar Full access por defecto.

Mantener separado el Worker pymes-control-pruebas, su D1 y Auth0. No modificarlos para publicar la web comercial. No cambiar DNS, activar indexación, contratar planes o dar accesos adicionales sin autorización específica del usuario.

Para publicar cambios de la web comercial, preferir commits revisados en main y la integración Git de Pages. Conservar indexingEnabled=false hasta autorización expresa de lanzamiento. Revisar pruebas y despliegue. Registrar en docs/CONTINUIDAD.md solamente hechos comprobados y pendientes, sin secretos. No confundir proyecto creado, build correcto, DNS migrado y conector autenticado.

Si OAuth no está conectado o faltan permisos, informar qué paso concreto falta y continuar el trabajo independiente. No afirmar que otro chat tiene acceso hasta probarlo allí.

