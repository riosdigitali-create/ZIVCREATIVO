# ZIV Creativo · Horizontes azules

Sitio público: https://zivcreativo.shop/

Sitio estático publicado mediante GitHub Pages desde `main`, carpeta raíz. Conservar `CNAME`. El repositorio de `ziv.mx` es independiente.

La portada conserva el contenido y la demo del ZIP proporcionado por el usuario, con una paleta azul y un fondo continuo inspirado en su HTML «Horizontes · Desde el borde».

## Fondo

`horizons.js` dibuja esferas texturizadas mediante WebGL, con iluminación direccional, borde atmosférico, nubes, reflejo oceánico y luces nocturnas en la Tierra. La portada comienza en órbita terrestre y continúa por Marte, Júpiter, Mercurio y Venus. El HTML independiente conserva su recorrido de Mercurio a Júpiter. El relieve y la órbita usan la misma superficie, sin superponer fotografías de terreno.

El fondo se comparte entre todas las secciones. Los paneles translúcidos conservan la legibilidad. Sólo se dibujan cuadros al cargar imágenes, cambiar el tamaño o interpolar un desplazamiento; no hay un bucle de animación permanente. Se limita la resolución de dibujo y se respeta movimiento reducido. El control del pie permite pausar el fondo. Si WebGL no está disponible, se muestra una imagen estática.

Mapas de Solar System Scope, CC BY 4.0; fuente, licencia y adaptaciones documentadas en `assets/horizons/credits.txt` y acreditadas en el pie. El recorrido es artístico, no representa distancias ni escalas científicas.

## Archivos

- `index.html`, `style.css`: portada y diseño responsivo.
- `app.js`: inicializa el fondo, el control de movimiento y la aparición de contenido.
- `mission.js`: simulación local de publicación, con producto y controles azules.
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

La portada recupera la entrada orbital cinematográfica original de 9,6 segundos (cabina, ascenso y salida a órbita). Se reproduce una vez por sesión y mantiene los controles de omitir, pausar y repetir. La reproducción automática se omite para enlaces con utm_source=flyer/instagram, navegación directa a secciones y movimiento reducido. Se conserva el fondo WebGL original, el astronauta y el simulador. Cuando WebGL no está disponible o no carga a tiempo, la misma cabina, secuencia de textos y duración se reproducen con una vista orbital animada en CSS.

- `conversion.css` y `conversion.js` añaden WhatsApp, cotización, servicios y FAQ.
- El formulario valida los campos obligatorios y el WhatsApp mexicano de diez dígitos, prepara una conversación con las respuestas y la fuente de procedencia, pero **no guarda datos ni envía automáticamente el mensaje**. El visitante debe pulsar Enviar en WhatsApp. No hay servidor ni base de datos por decisión del propietario.
- Se emiten eventos `whatsapp_click`, `quote_click`, `quote_form_submitted` y `demo_completed` en `window.dataLayer` y `ziv:conversion`, sin datos personales. No hay proveedor de analítica conectado ni panel de medición.
- Para rastrear fuentes, usar `?utm_source=flyer` o `?utm_source=instagram` en los enlaces de campaña. Los mensajes incluyen la fuente.
- intro.js e intro.css controlan la entrada orbital original y su reproducción manual desde el pie.
