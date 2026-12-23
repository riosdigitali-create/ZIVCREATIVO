# ZIV Creativo · Recorrido orbital

Sitio público: https://zivcreativo.shop/

Sitio estático publicado mediante GitHub Pages desde `main`, carpeta raíz. Conservar `CNAME`. El repositorio de `ziv.mx` es independiente.

La portada conserva el contenido y la demo del ZIP proporcionado por el usuario, con una paleta azul y violeta y un fondo inspirado en su HTML «Horizontes · Desde el borde».

`flight.css` y `flight.js` controlan la navegación, el movimiento al desplazar la página y las escenas `assets/journey/orbit.webp` y `assets/journey/rings.webp`. El recorrido respeta la preferencia de movimiento reducido.

## Fondo

`horizons.js` dibuja esferas texturizadas mediante WebGL, con iluminación direccional, borde atmosférico, nubes, reflejo oceánico y luces nocturnas en la Tierra. La portada comienza en órbita terrestre y continúa por Marte, Júpiter, Mercurio y Venus. El HTML independiente conserva su recorrido de Mercurio a Júpiter. El relieve y la órbita usan la misma superficie, sin superponer fotografías de terreno.

El fondo se comparte entre todas las secciones. Los paneles translúcidos conservan la legibilidad. Sólo se dibujan cuadros al cargar imágenes, cambiar el tamaño o interpolar un desplazamiento; no hay un bucle de animación permanente. Se limita la resolución de dibujo y se respeta movimiento reducido. El control del pie permite pausar el fondo. Si WebGL no está disponible, se muestra una imagen estática.

Mapas de Solar System Scope, CC BY 4.0; fuente, licencia y adaptaciones documentadas en `assets/horizons/credits.txt` y acreditadas en el pie. El recorrido es artístico, no representa distancias ni escalas científicas.

## Archivos

- `index.html`, `style.css`: portada y diseño responsivo.
- `app.js`: inicializa el fondo, el control de movimiento y la aparición de contenido.
- `mission.js`: simulación local de publicación, con una selección de canales.
- `horizontes.html`: recorrido independiente con selector de planetas y modo sin guía.
- `scripts/export-horizons.py`: genera un HTML autónomo con todos los mapas y el motor incluidos. Ejemplo: `python scripts/export-horizons.py C:/ruta/Horizontes-Afinado.html`.
- Portafolio, galerías y demos anteriores conservados.

La demo no publica mercancía ni hace cobros. El contacto principal es WhatsApp +52 55 3948 0470; el correo queda como contacto secundario.

## Verificación

Vista local: `python -m http.server 4181 --bind 127.0.0.1`.
Sintaxis: `node --check horizons.js`, `node --check app.js`, `node --check mission.js`.
Revisar escritorio y móvil, recorrido, selección de canales, finalización, reinicio y pausa antes de publicar.

`assets/ismael.css`, `assets/ismael.mjs` y `tests/web48.test.mjs` pertenecen a una portada anterior; sus pruebas de contenido no aplican a esta versión.

## Captación comercial (2026-12-22)

La portada mantiene una llegada cinematográfica de 1.4 s por detrás del contenido. Se omite para UTM, enlaces a secciones y movimiento reducido. El despegue original de 9.6 s continúa disponible mediante «Repetir despegue», con alternativa CSS cuando WebGL no está disponible.

- Las marcas de la sección de canales y la demo se limitan a los canales definidos para la oferta: Mercado Libre, Amazon, Walmart y Coppel. Su acceso requiere autorización de la cuenta de vendedor. Las marcas no implican alianzas.
- Activos originales: Mercado Libre (CDN de navegación oficial, https://http2.mlstatic.com/ui/navigation/2.3.5/mercadolibre/logo__large@2x.png), Amazon (https://press.aboutamazon.com/logos), Walmart (versión México, https://commons.wikimedia.org/wiki/File:Walmart_logo_(2025;_Alt_2).svg), Coppel (https://commons.wikimedia.org/wiki/File:Coppel_2025.svg). Se sirven localmente sin modificaciones.
- El formulario valida campos y registra el origen de la cotización (UTM, demo o tarjeta de servicio). La ruta de WhatsApp se mantiene. Para activar el guardado, configura el atributo data-lead-endpoint del formulario con una URL HTTPS que reciba JSON mediante POST text/plain y devuelva {ok:true,saved:true,notified:true}. No se confirma el guardado si la respuesta no lo acredita.
- Hasta conectar un backend, el visitante debe pulsar Enviar en WhatsApp, y la página no afirma haber almacenado los datos.
- Eventos de conversión expuestos en window.dataLayer y ziv:conversion, sin respuestas personales. No hay panel de analítica conectado.

## Recorrido visual · diciembre 2026

La entrada automática usa exclusivamente una breve animación de fondo; `#launch-intro` nace oculto y se activa con «Ver despegue» en la portada o «Repetir despegue» en el pie. Las escenas originales de servicios se sirven en una textura WebP compacta. Las tarjetas de visión, ruta, ayuda y cotización conservan el lenguaje espacial sin ocultar la oferta. La demo muestra una cuadrícula completa de destinos. En pantallas de hasta 700 px, el sitio dispone de un área desplazable y una franja independiente de WhatsApp; el fondo usa las métricas del área desplazable.

La página de diagnóstico `qa/mobile.html` permite revisar viewports de 360, 390 y 430 px en navegador; no es una medición en dispositivos físicos. Incluye modo flyer para verificar que no se activa la entrada automática.

Hasta conectar un endpoint real, el formulario prepara un WhatsApp y no conserva prospectos. Ver `backend/README.md` para conectar la cuenta de Google, la hoja privada y la notificación a hola@ziv.mx. El texto de la interfaz debe actualizarse al confirmar guardado y notificación.
