# Valda · Web Page

Clon estático del sitio inmobiliario de la torre **Valda** (livevalda.com), frente a la
Angelópolis sobre el Blvd. Atlixcáyotl en Puebla, México.

## Objetivo

Reconstruir una réplica local del sitio para trabajarla sin dependencia del servidor
de producción: misma narrativa, misma estructura de contenido y sus activos.

## Estructura

```
assets/
  css/   hojas de estilo (base y extendida)
  js/    scripts del sitio
  img/   imagenes, iconografia, tipologias y video
*.html   paginas del clon (8 paginas) + index
```

## Paginas

`index.html`, `concepto.html`, `departamentos.html`, `oficinas.html`, `amenidades.html`,
`mapa-interactivo.html`, `contacto.html` y `aviso-de-privacidad.html`.

## Entorno

- HTML, CSS y JavaScript puro (sin framework).
- Servidor de desarrollo: cualquier estatico (`python3 -m http.server`).
- Verificacion local: las 8 paginas responden 200 y los assets referenciados existen.
