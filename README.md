# Emeria LAB

Web de **Emeria LAB**, laboratorio de innovación audiovisual (Universidad Internacional de La Rioja, UNIR TV). *Transformamos conocimiento en impacto.*

[Ver sitio en vivo](https://javicanton.github.io/emerialab/)

## Qué contiene

| Página | Contenido |
|---|---|
| `index.html` | Portada de una sola página: servicios por líneas, formas de contratar, método, trabajos, equipo y contacto |
| `servicios.html` | Catálogo completo por líneas y diagnóstico de siete preguntas |
| `formatos.html`, `format.html` | Biblia de formatos audiovisuales (recurso de consulta, enlazado desde el pie) |
| `briefing.html` | Hoja de presentación A4 para compañeros de UNIR (pantalla interactiva y PDF) |

Es un sitio estático, sin dependencias ni paso de compilación. Para verlo en local:

```bash
python3 -m http.server 8000
```

## Dónde se edita el contenido

Todo el contenido vive en `data.js`. El bloque final del fichero alimenta la portada.

### Añadir un trabajo

Añade un objeto al array `data.works`. Aparece en la galería sin tocar nada más.

```js
{
  id: "identificador-unico",
  title: "Título del trabajo",
  year: 2026,
  type: "Documental",        // se muestra como etiqueta y en la carátula
  line: "audiovisual",       // id de una línea: proyectos, audiovisual, datos, estrategia, lab
  duration: "12 min",        // opcional
  summary: "Una o dos frases.",
  url: "https://...",        // opcional; sin enlace no se muestra botón
  thumb: "assets/works/mi-imagen.jpg" // opcional; sin imagen se pinta una carátula de marca
}
```

Las imágenes van en `assets/works/`, en proporción 16:9. La galería muestra seis trabajos y añade un botón para ver más; el filtro por línea aparece solo.

### Añadir una persona al equipo

Añade un objeto a `data.team`:

```js
{ name: "Nombre Apellido", role: "Realización", area: "core", photo: "assets/team/nombre.jpg" }
```

`area` es el id de un área de `data.areas` (`ceb`, `core`, `engine`, `brain`). Sin `photo` se muestran las iniciales.

### Añadir o mover un servicio

1. Añade el servicio a `data.services` (o al bloque `data.services.push(...)`), con `id`, `name`, `subtitle`, `tags`, `description`, `includes` y `priceFrom`. Opcionales: `example` (`{ label, href }`), `embed` (`{ src, title }`) y `gallery` (lista de `{ src, alt }`).
2. Incluye su `id` en el array `services` de la línea que corresponda dentro de `data.lines`. El orden de ese array es el orden en pantalla.

### Configurar el formulario de contacto

GitHub Pages no tiene servidor, así que el formulario necesita un destino. En `data.contact`:

- `endpoint`: URL de un servicio de formularios que acepte un POST con JSON (por ejemplo Formspree).
- `email`: dirección de respaldo. Si no hay `endpoint`, el formulario abre un correo ya redactado dirigido a ella.

### Hoja de presentación (`briefing.html`)

Hoja A4 con el sistema de diseño EmeriaLab × UNIR (variante Campus UNIR). En pantalla inserta el steamgraph y reserva el hueco del ejemplo de video-abstract; al imprimir, el vídeo pasa a un código QR y el steamgraph a una imagen que enlaza a la versión interactiva.

- **Color**: selector de cinco variantes arriba (Campus, Fucsia, Azul UNIR, Noche y Turquesa). Se recuerda la última elegida y se puede enlazar una concreta con `?color=fucsia`, `?color=azul`, `?color=noche` o `?color=turquesa`. El PDF sale en la variante elegida.
- **PDF**: botón «Descargar en PDF» (o Imprimir) → Guardar como PDF, A4, márgenes Ninguno.
- **Lo editable** está al principio de `briefing.js`, en `BRIEFING`: la URL de inserción del video-abstract (`video.embed`), adónde lleva su QR (`video.qr`, ahora provisional al showroom), si el QR sigue siendo provisional (`video.qrIsTemporary`) y el correo de contacto (`email`).
- Los QR se generan en el navegador con `assets/vendor/qrcode.js` (qrcode-generator, MIT).
- El texto está en `briefing.html` y debe caber en una sola página A4: si se alarga, revisa el PDF.

## Marca

- Logos oficiales en `assets/brand/` (manual de identidad corporativa). No se redibujan ni se colocan sobre fondos que no sean negro, blanco, lima o magenta.
- Colores: negro `#000000`, lima `#defa16`, magenta `#f50152`.
- Tipografía: Barlow (SIL Open Font License), servida desde `assets/fonts/`.
- `emeria.css` es la hoja de la portada; `styles.css`, la de las páginas secundarias.

## Despliegue

Cada cambio en `main` se publica en GitHub Pages mediante `.github/workflows/pages.yml`.
