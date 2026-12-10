# dyyys0ft.github.io

Sitio personal de Daniel Yanez Bravo (DYB): productos, capturas reales, herramientas,
habilidades y contacto.
Publicado con GitHub Pages en https://dyyys0ft.github.io.

## Estructura

- `index.html` — página única, bilingüe (ES/EN), con galería y lightbox.
- `assets/styles.css` — diseño oscuro con acentos por producto, responsive.
- `assets/app.js` — cambio de idioma, año del footer, lightbox y descarga de RECREC.
- `assets/shots/` — capturas optimizadas en WebP de RECREC, ISIM, OlmedoRides y Oasis Live '25.
- `assets/og.png` — imagen para compartir en redes.
- `assets/favicon.svg`, `assets/dyb-touch.png` — iconos del sitio.
- `404.html`, `robots.txt`, `sitemap.xml`.

## Editar contenido

Los textos bilingües viven en el HTML con `data-es` y `data-en`.
El idioma inicial es español; el botón EN/ES lo cambia y lo guarda en `localStorage`.
También se puede abrir una versión en inglés con `?lang=en`.

Las capturas se abren en un lightbox: cada botón usa `data-shot`, `data-shot-title`
y `data-shot-caption-es` / `data-shot-caption-en`.

El botón de descarga consulta la última release de
[RECREC](https://github.com/dyyys0ft/RECREC/releases) en la API de GitHub y enlaza
directamente al instalador. Si la API falla, queda el enlace a la página de releases.

El bloque de ISIM consulta la última release de
[ISIM](https://github.com/dyyys0ft/ISIM/releases) y enlaza a los paquetes de
Windows, macOS (Apple Silicon/Intel) y Linux (x64/ARM64). Si la API falla,
quedan los enlaces a la página de releases.

## Publicar

```powershell
git add -A
git commit -m "Update site"
git push origin master
```

GitHub Pages reconstruye el sitio automáticamente desde `master` (hay un `.nojekyll`).
