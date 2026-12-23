# Guardado de prospectos: conexión pendiente

El sitio se publica estáticamente con GitHub Pages. El formulario solo declara guardado cuando un servicio real confirma que creó la fila.

## Opción Google Sheets + Apps Script
1. Crear una hoja de cálculo privada en la cuenta del propietario. Copiar su ID.
2. Crear un proyecto en Google Apps Script y pegar GoogleAppsScript.gs.
3. En **Configuración del proyecto → Propiedades del script**, establecer SHEET_ID (ID de la hoja privada) y NOTIFY_TO (hola@ziv.mx).
4. Ejecutar setup y autorizar SpreadsheetApp y MailApp. Verificar las pestañas Prospectos y Errores.
5. Publicar como aplicación web, ejecutar como propietario, accesible a visitantes anónimos. El endpoint debe aceptar POST sin autenticación; la hoja no debe compartirse públicamente.
6. Probar desde el origen https://zivcreativo.shop con datos ficticios e ID único; revisar que la respuesta JSON confirme saved:true, que se cree exactamente una fila y llegue el correo configurado. Si el navegador no permite leer la respuesta por CORS, colocar un proxy autorizado (por ejemplo, Cloudflare Worker) que reenvíe el POST y devuelva JSON con los encabezados CORS limitados al dominio. No usar no-cors como confirmación.
7. Solo tras confirmar la prueba, poner la URL HTTPS final en data-lead-endpoint del formulario, actualizar el aviso de privacidad y probar de nuevo. Revisar y exportar los prospectos desde Google Sheets → Archivo → Descargar.
8. Mantener el endpoint protegido contra abuso (control de cuota y límites en el proxy, CAPTCHA si hay abuso). El script valida entradas, usa un campo trampa y evita duplicados del mismo ID. Las notificaciones fallidas se registran en la hoja. No registrar respuestas personales en herramientas de analítica.

No se incluye un ID de hoja, credenciales ni una URL pública ficticia.
