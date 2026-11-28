# Portal Web Personal en la Nube — Benjamin Hernandez

Proyecto propio desarrollado para el curso **Herramientas de Desarrollo** (UTP Ica), integrando **Visual Studio Code**, **Git**, **GitHub Actions** y despliegue en nube (**Azure Static Web Apps Free** / **GitHub Pages**).

## Estructura del proyecto
- `index.html`: página principal del portafolio y verificación de estado.
- `styles.css`: estilos responsivos sin librerías externas.
- `app.js`: interactividad de filtros por categoría y prueba de estado.
- `package.json` y `tests/site.test.js`: pruebas automáticas con `node --test`.
- `.github/workflows/ci.yml`: validación automática en cada `push` y `pull_request` hacia `main`.
- `.github/workflows/diagnostico.yml`: workflow manual (`workflow_dispatch`) según la Guía Teórico-Práctica.
- `.github/workflows/pages.yml`: publicación automática de respaldo en GitHub Pages.

## Prueba local
```bash
npm test
```

Para abrir la página localmente desde VS Code (Live Server) o con Python:
```bash
python -m http.server 8080
```
Luego abrir `http://localhost:8080`.
