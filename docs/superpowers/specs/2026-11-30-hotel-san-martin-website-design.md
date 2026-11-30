# Hotel San Martín (San José de Jáchal) — Especificación de Diseño Web

**Fecha:** 2026-11-30  
**Tipo de proyecto:** Web demo estática para propuesta comercial  
**Establecimiento:** Hotel San Martín — Juan de Echegaray 387, San José de Jáchal, San Juan, Argentina  
**Referencia estética:** Grand Hotel Vesuvio (`vesuvio.it`) — editorial hotelero atemporal adaptado a la identidad real del hotel y al norte sanjuanino

---

## 1. Objetivo y Alcance

Construir una landing page editorial de una sola página (*one-page*) para presentar como propuesta comercial a los dueños del Hotel San Martín. La página debe elevar la percepción de calidad del alojamiento usando sus fotos reales y datos auténticos de San José de Jáchal, priorizando tres canales claros de conversión:

1. **Reserva / consulta directa por WhatsApp** (con mensaje prellenado según fechas, huéspedes y habitación).
2. **Formulario de consulta interactivo** (con validación, confirmación visual en pantalla y envío opcional inmediato a WhatsApp).
3. **Redirección a Booking.com** en nueva pestaña.

### Fuera de alcance (YAGNI)
- Backend, base de datos o motor de reservas propio con pagos online.
- Panel de administración / CMS o gestión dinámica de tarifas y disponibilidad.
- Sistema multiidioma (el sitio estará en español rioplatense/argentino).

---

## 2. Datos Reales del Hotel (Configurables)

Centralizados en `js/config.js` para edición inmediata si la propuesta se concreta:

- **Nombre:** Hotel San Martín
- **Dirección:** Juan de Echegaray 387, San José de Jáchal, San Juan, Argentina
- **Teléfono fijo:** `02647-420431`
- **WhatsApp:** `+54 9 264 447-5444` (`5492644475444`)
- **Booking.com:** URL directa de búsqueda/ficha del Hotel San Martín San José de Jáchal en Booking.com
- **Google Maps:** Embed y enlace externo a la ubicación oficial en Juan de Echegaray 387
- **Servicios verificados:** Desayuno incluido, cochera privada gratuita, Wi-Fi gratuito, aire acondicionado y calefacción, TV de pantalla plana, baño privado, recepción 24 horas, salón/desayunador compartido y política *pet-friendly*.
- **Categorías de habitaciones:** Doble Renovada (Superior), Doble Clásica y Triples / Cuádruples Familiares.

---

## 3. Identidad Visual y Dirección de Arte

Inspirada en el ritmo editorial de *Grand Hotel Vesuvio* y anclada en la paleta física de las fotos del Hotel San Martín:

### Paleta de colores (Tokens CSS)
- `--bg-ivory: #F7F3EC` — Fondo principal cálido.
- `--bg-linen: #FCFBF8` — Superficie secundaria / tarjetas.
- `--bg-charcoal: #1C1917` — Hero, bandas de contraste y footer.
- `--accent-terracotta: #B85334` — Acento principal (inspirado en los pilares de la fachada).
- `--accent-terracotta-dark: #974025` — Estado hover de botones primarios.
- `--accent-ochre: #A67C52` — Detalles editoriales, divisores y etiquetas.
- `--text-primary: #26211D` — Texto principal sobre fondos claros.
- `--text-muted: #6B6057` — Texto secundario y pies de foto.
- `--text-on-dark: #F7F3EC` — Texto sobre fondos oscuros.
- `--border-subtle: rgba(38, 33, 29, 0.12)` — Líneas divisorias finas.

### Tipografía (Google Fonts)
- **Display / Títulos:** `Cormorant Garamond` (pesos 400, 500, 600 + cursiva 400/500 para énfasis editoriales).
- **Cuerpo / UI:** `Plus Jakarta Sans` (pesos 400, 500, 600 para párrafos, botones, etiquetas y formularios).

### Fotografía y Recursos (`assets/images/`)
Se copian las 5 fotos reales de la carpeta raíz con nombres semánticos (conservando los archivos originales intactos):
- `fachada.png` (de `descarga.png`) — Hero principal.
- `habitacion-renovada.png` (de `descarga (1).png`) — Habitación Doble Renovada.
- `antebano.png` (de `descarga (2).png`) — Detalle de equipamiento / Habitación Triple y Familiar.
- `habitacion-clasica.png` (de `descarga (3).png`) — Habitación Doble Clásica.
- `salon-desayunador.png` (de `descarga (4).png`) — Sección Hospitalidad y Desayuno & Salón.
- `jachal-paisaje.png` — Imagen editorial generada/curada del paisaje del norte sanjuanino (Cuesta de Huaco / Ruta 40 al atardecer) para la sección *El Alma de Jáchal*.

---

## 4. Arquitectura de Secciones (`index.html`)

1. **Header Fijo Minimalista**
   - Transparente sobre el hero; transiciona a fondo marfil translúcido con borde sutil al superar 60 px de scroll.
   - Marca tipográfica *Hotel San Martín* (izquierda), links de anclaje (`El Hotel`, `Habitaciones`, `Servicios`, `Jáchal`, `Contacto`) y CTA `Reservar` (derecha).
   - Menú hamburguesa accesible con panel desplegable en móvil.

2. **Hero Full-Bleed (`min-height: 100svh`)**
   - Imagen de fondo `fachada.png` con velo oscuro degradado para contraste AA/AAA.
   - Kicker: `SAN JOSÉ DE JÁCHAL · SAN JUAN`.
   - Título H1 editorial: *Hospitalidad tradicional en el corazón de Jáchal*.
   - Subtítulo breve destacando ubicación céntrica, descanso y atención 24 h.
   - **Barra de consulta rápida:** Campos de Check-in, Check-out, Huéspedes (1 a 4+) + botón primario **Consultar por WhatsApp** + botón secundario **Ver en Booking**.
   - Indicador inferior animado `SCROLL DOWN` con enlace suave a `#hotel`.

3. **El Arte de la Hospitalidad (`#hotel`)**
   - Layout editorial asimétrico (texto + relato a la izquierda, fotografía del salón/ambiente a la derecha).
   - Destaca la tradición del hotel en Juan de Echegaray 387, la calidez familiar y el confort para turistas de la Ruta 40 y viajeros laborales.
   - Grilla fina de 4 pilares clave: **Recepción 24 hs**, **Desayuno incluido**, **Cochera privada**, **Pet-Friendly**.

4. **Habitaciones & Descanso (`#habitaciones`)**
   - Encabezado editorial y 3 bloques/tarjetas curadas con fotos reales:
     - **Doble Renovada:** Cama matrimonial, piso símil madera, iluminación cálida, aire acondicionado, calefacción, TV, Wi-Fi y baño privado (`habitacion-renovada.png`).
     - **Doble Clásica:** Ambiente sereno con sillón de lectura, aire acondicionado, calefacción, TV, Wi-Fi y baño privado (`habitacion-clasica.png`).
     - **Triple & Familiar:** Espacios pensados para familias o grupos en viaje por San Juan, con antebaño de mármol, aire acondicionado, TV y Wi-Fi (`antebano.png`).
   - Cada tarjeta incluye dos acciones: **Consultar esta habitación** (desplaza suavemente al formulario y preselecciona la categoría) y enlace directo **WhatsApp** con esa habitación precargada.

5. **Desayuno & Servicios (`#servicios`)**
   - Banda de contraste suave combinando `salon-desayunador.png` con la propuesta del desayuno incluido y el salón compartido, más listado limpio de todos los servicios incluidos (Wi-Fi en todo el hotel, cochera privada gratuita, aire acondicionado frío/calor, recepción 24 h, patio/jardín, admisión de mascotas).

6. **El Alma de Jáchal (`#jachal`)**
   - Sección editorial en tono oscuro (`--bg-charcoal`) inspirada en *L'anima di Napoli* de Vesuvio, con `jachal-paisaje.png`.
   - Cuatro puntos de interés reales con distancia/contexto breve: **Cuesta de Huaco**, **Ruta Nacional 40**, **Molinos Harineros Históricos** y **Dique Cuesta del Viento**.

7. **Reservas, Formulario de Consulta y Ubicación (`#contacto`)**
   - Layout de dos columnas en desktop (apilado en móvil):
     - **Columna izquierda — Formulario de consulta:** Nombre y apellido, Teléfono o Email, Fecha de entrada, Fecha de salida, Cantidad de huéspedes, Tipo de habitación (opcional, preseleccionable desde las tarjetas) y Mensaje. Validación en cliente con mensajes claros. Al enviar, muestra tarjeta de confirmación con el resumen de la consulta y botón **"Enviar consulta por WhatsApp ahora"**.
     - **Columna derecha — Contacto directo y Mapa:** Tarjetas de acción directa a **WhatsApp** (`+54 9 264 447-5444`) y **Booking.com**, dirección (Juan de Echegaray 387), teléfono fijo (`02647-420431`), horarios de check-in/check-out orientativos y mapa embebido de Google Maps (`iframe` con `loading="lazy"`) + enlace *"Cómo llegar en Google Maps"*.
   - **Footer editorial:** Nombre, dirección, navegación rápida y nota discreta de copyright.
   - **Botón flotante de WhatsApp:** Discreto en esquina inferior derecha con `aria-label` claro.

---

## 5. Arquitectura Técnica y Módulos

```text
Hotel San Martin/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── config.js       # Datos del hotel (teléfonos, WhatsApp, Booking, mapa)
│   ├── booking.js      # Lógica pura: validación de fechas y armado de URLs
│   └── main.js         # Controlador UI: header, menú móvil, reveal, formulario
├── tests/
│   └── booking.test.mjs # Pruebas unitarias con node:test para js/booking.js
└── assets/
    └── images/
        ├── fachada.png
        ├── habitacion-renovada.png
        ├── antebano.png
        ├── habitacion-clasica.png
        ├── salon-desayunador.png
        └── jachal-paisaje.png
```

### Diseño de módulos y fronteras
Para garantizar que la demo funcione tanto abriendo `index.html` con doble clic (`file://`, sin bloqueos CORS de ES modules) como publicada en hosting estático o testeada con Node, los módulos exponen su API mediante un patrón UMD ligero (`window.HotelSanMartin` en navegador y `module.exports` en Node):

- **`js/config.js`:** Define `HOTEL_CONFIG` (datos del hotel y enlaces). No toca el DOM.
- **`js/booking.js`:** Funciones puras sin dependencia del DOM:
  - `validateStayDates(checkIn, checkOut, todayISO)`: verifica que ambas fechas existan si se proveen, que `checkIn >= todayISO` y `checkOut > checkIn`. Devuelve `{ valid: boolean, error?: string }`.
  - `buildWhatsAppMessage(inquiry)`: redacta un mensaje limpio en español con fechas formateadas (`DD/MM/YYYY`), huéspedes, categoría de habitación, nombre y comentarios.
  - `buildWhatsAppUrl(phone, inquiry)`: retorna `https://wa.me/${phone}?text=${encodeURIComponent(message)}`.
  - `buildBookingUrl(baseUrl, { checkIn, checkOut, guests })`: agrega parámetros de búsqueda (`checkin`, `checkout`, `group_adults`) cuando están presentes o retorna la URL base limpia.
- **`js/main.js`:** Consume `window.HotelSanMartin.config` y `window.HotelSanMartin.booking`, conecta eventos de barra hero, tarjetas de habitaciones, formulario de consulta, menú móvil, header sticky y animaciones `IntersectionObserver` (respetando `prefers-reduced-motion`).

---

## 6. Manejo de Errores y Estados

- **Fechas inválidas:** Si la salida es igual o anterior a la entrada (o la entrada es pasada), se muestra un mensaje claro bajo el campo sin abrir WhatsApp ni enviar el formulario.
- **Campos incompletos en formulario:** Validación personalizada accesible (`aria-invalid`, mensaje inline) para nombre y medio de contacto.
- **Reducción de movimiento:** `@media (prefers-reduced-motion: reduce)` desactiva transiciones de entrada y desplazamientos animados.
- **Carga de mapa offline/lenta:** El `iframe` de Google Maps usa `loading="lazy"` y siempre está acompañado por la dirección textual y el botón directo *"Abrir en Google Maps"*.

---

## 7. Estrategia de Verificación

1. **Pruebas unitarias (`node --test tests/booking.test.mjs`):**
   - Validación de fechas (válidas, salida anterior a entrada, misma fecha, fecha pasada, fechas vacías permitidas en consulta general).
   - Formato de mensaje de WhatsApp (con todos los campos, solo habitación, consulta mínima).
   - Construcción de URL de WhatsApp y de Booking.com con y sin fechas.
2. **Verificación visual e interactiva en navegador:**
   - Servir localmente y revisar en viewport desktop (1440×900) y móvil (390×844).
   - Comprobar carga sin errores de consola, todas las imágenes renderizadas, legibilidad sobre el hero, menú móvil, preselección de habitación, validación de error del formulario, estado de confirmación del formulario y apertura correcta de links de WhatsApp y Booking.
