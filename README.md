# Gaylord Fucker — Portafolio

Portafolio personal de Gaylord Fucker: Maestro en Música con énfasis en Ingeniería de Sonido y Composición, MSc en Creación Audiovisual.

Sitio estático bilingüe (ES/EN) hecho en HTML, CSS y JavaScript puro. Publicado con GitHub Pages.

## Estructura

- `index.html` — Home
- `about.html` — Sobre mí
- `services.html` — Servicios
- `portfolio.html` — Portafolio + testimonios
- `contact.html` — Contacto
- `css/styles.css` — Estilos globales
- `css/pages.css` — Estilos por página
- `js/i18n.js` — Traducciones ES/EN
- `js/main.js` — Navegación y utilidades
- `js/portfolio.js` — Datos de proyectos y filtros

## Cómo editar los proyectos

Abre `js/portfolio.js` y edita el array `PROJECTS`. Cada proyecto tiene campos en español e inglés (`title` / `title_en`, etc.).

### Cómo insertar un SoundCloud embed

1. Ve a tu track en SoundCloud.
2. Click en **Share → Embed**.
3. Copia el `src` del iframe (la URL que empieza con `https://w.soundcloud.com/player/...`).
4. Pega esa URL en el campo `soundcloud` del proyecto.

## Cómo subir a GitHub Pages

```bash
# 1. Clona tu repo existente
git clone https://github.com/tomascamporp/davidrioscruz.git
cd davidrioscruz

# 2. Copia todos los archivos del portafolio a esta carpeta
#    (index.html, about.html, ..., css/, js/, assets/)

# 3. Sube los cambios
git add .
git commit -m "Portafolio inicial"
git push origin main
