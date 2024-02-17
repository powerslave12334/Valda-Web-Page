# Valda · Web Page

Clon estático y **rediseñado** del sitio inmobiliario de la torre **Valda**
(livevalda.com), frente a la Angelópolis sobre el Blvd. Atlixcáyotl en Puebla.

## Identidad: Talavera vertical

Rediseño visual inspirado en la talavera poblana:

- Noche talavera (`ink`) como base y cobalto profundo en los paneles.
- Azulejo limón como único acento.
- Tipografía display **Bodoni Moda** + cuerpo **Barlow** + etiquetas **IBM Plex Mono**.
- Firma de marca: **rail-torre** a la izquierda, con un "ascensor" que marca el
  nivel de lectura a medida que haces scroll (desktop) y un contador compacto en movil.

## Estructura

```
assets/
  css/
    style-min.css       base original del clon
    extends-min.css     utilidades heredadas
    redesign.css        capa de identidad Talavera vertical
  js/
    main.js / app.js    comportamiento heredado
    redesign.js         rail-torre + envío visual de formularios
  img/                  imagenes, iconografia, tipologias y video
*.html                  8 paginas del clon rediseñadas
```

## Formularios

Los formularios son 100 % front-end (visuales): validan, muestran confirmacion y
no envían datos a ningún backend.

## Entorno

- HTML, CSS y JavaScript puro.
- Servidor de desarrollo: `python3 -m http.server` (raíz del proyecto).


## Validación

- Servidor local: las 8 paginas responden 200 y todos los assets referenciados existen.
- Sin errores de consola propios (los únicos avisos provienen de CDN externos
  bloqueados en redes corporativas).
- Responsive: desktop (con rail-torre) y móvil (con indicador compacto).
