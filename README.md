# Estudio Siete Dos — Sitio Web

Sitio web estático pensado para **GitHub Pages** (100% gratis, sin servidor ni compilación).

## Estructura

- `index.html` — Página principal.
- `data/content.js` — **El único archivo que necesitás editar** para cargar tus plugins reales, links de Patreon/GitHub, correo, novedades, tips y herramientas IA.
- `assets/css/styles.css` — Diseño oscuro de estudio con la paleta neón de Estudio Siete Dos.
- `assets/js/app.js` — Lógica de filtros, búsqueda, modales y onda espectral animada.

## Cómo editar tu contenido

Abrí `data/content.js` y actualizá:

1. `site.email`, `site.patreonUrl` y `site.githubUrl`.
2. `plugins`: reemplazá los 3 ejemplos por tus plugins reales. Cuando subas un instalador en **GitHub Releases**, pegá el enlace en `downloadUrl`.
3. `featuredProject.primaryLink`: pegá el enlace al repositorio de **Chatbot for SUNO prompts**.
4. `articles`: sumá novedades, tips de audio o misceláneas copiando uno de los objetos del array.

## Cómo subirlo a GitHub Pages (gratis)

1. Creá una cuenta en [github.com](https://github.com) si todavía no tenés.
2. Creá un **repositorio público** nuevo (por ejemplo `estudio-siete-dos`).
3. Subí todos los archivos y carpetas de este directorio (`index.html`, `README.md`, `assets/`, `data/`).
4. En el repositorio, entrá a **Settings → Pages**.
5. En **Build and deployment → Source**, elegí **Deploy from a branch**, rama `main` y carpeta `/ (root)`. Hacé clic en **Save**.
6. En ~1 minuto tu web estará online en:
   `https://TU-USUARIO.github.io/estudio-siete-dos/`

## Cómo subir tus plugins para descarga directa

1. Dentro del mismo repo en GitHub, entrá a **Releases → Create a new release**.
2. Poné la versión (ej. `v1.0.0`), adjuntá el `.zip` / `.vst3` / `.clap` (hasta 2 GB por archivo gratis) y publicá.
3. Copiá el link del archivo publicado y pegalo en `downloadUrl` dentro de `data/content.js`.
