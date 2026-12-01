# Exactly Consulting — sitio web

Sitio estático (HTML/CSS/JS, sin build) de Exactly Consulting, consultora boutique de aviación (Ginebra). Versión v9 (en revisión con el cliente). Idioma del sitio: inglés.

> **No editar aquí.** Este repo se genera desde el repo de trabajo de los mockups con un script de deploy.
> Cualquier cambio hecho directamente aquí (salvo este README) se sobrescribe en la próxima publicación.

## Publicación
Publicado con GitHub Pages desde la rama `main` (raíz):
https://die-ortiz.github.io/exactly-consulting-site/

## Estructura
- `index.html` — página única.
- `legal-notice.html` y `privacy-policy.html` — aviso legal y política de privacidad (plantilla pendiente de validación del cliente).
- `img/` — fotos, retrato recortado y `logos/` (SVG/PNG).
- `img/brand/` — logo de Exactly Consulting y favicons.
- `fonts/` — Newsreader y Hanken Grotesk, autoalojadas.
- `og.jpg` — imagen para vistas previas al compartir el link.

## Previsualizar
```
python3 -m http.server 8000
```
Abrir http://localhost:8000/

## Pendientes
- Dominio definitivo `exactlyconsulting.org`.
- Quitar `<meta name="robots" content="noindex, nofollow">` de `index.html` al publicar en el dominio definitivo.
- Backend del formulario de contacto (atributo `data-endpoint`).
