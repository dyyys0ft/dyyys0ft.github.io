# dyyys0ft.github.io

Sitio personal de Daniel Yanez: productos, herramientas, habilidades y contacto.
Publicado con GitHub Pages en https://dyyys0ft.github.io.

## Estructura

- `index.html` — página única, bilingüe (ES/EN).
- `assets/styles.css` — diseño editorial oscuro, responsive.
- `assets/app.js` — cambio de idioma, año del footer y descarga de RECREC.
- `assets/recrec.png` / `assets/recrec-window.png` — icono y captura del producto.
- `assets/og.png` — imagen para compartir en redes.
- `404.html`, `robots.txt`, `sitemap.xml`.

## Editar contenido

Los textos bilingües viven en el HTML con `data-es` y `data-en`.
El idioma inicial es español; el botón EN/ES lo cambia y lo guarda en `localStorage`.
También se puede abrir una versión en inglés con `?lang=en`.

El botón de descarga consulta la última release de
[RECREC](https://github.com/dyyys0ft/RECREC/releases) en la API de GitHub y enlaza
directamente al instalador. Si la API falla, queda el enlace a la página de releases.

## Publicar

```powershell
git add -A
git commit -m "Update site"
git push origin main
```

GitHub Pages reconstruye el sitio automáticamente desde `main` (hay un `.nojekyll`).
