# AndesTech Store — Tienda Web de Celulares y Hardware PC

Tienda web demostrativa de celulares, tarjetas gráficas y componentes de PC con catálogo dinámico, búsqueda, filtros y carrito con cálculo automático en soles (`S/`).

## Cómo se aplican las 3 guías del curso en este proyecto
1. **Guía 2 (Git y GitHub):** Estructura ordenada (`data/`, `tests/`, `.github/`), `.gitignore`, `CHANGELOG.md`, `SECURITY.md`, plantilla de PR y trabajo por ramas/commits.
2. **Guía 1 (GitHub Actions):** Workflows automatizados en `.github/workflows/ci.yml` (pruebas unitarias en cada `push`/`pull_request`), `diagnostico.yml` (`workflow_dispatch`) y `pages.yml`.
3. **Guía 3 (Docker y Nube Azure):** `Dockerfile` con `nginx:1.27-alpine` listo para contenedorizar la tienda y flujo `azure-deploy.yml` preparado para Azure Static Web Apps usando `secrets`.

## Ejecución y pruebas locales
```bash
npm test
python -m http.server 8080
```
Abrir `http://localhost:8080` en el navegador.

## Uso responsable
Catálogo 100% ficticio con fines académicos. No almacena contraseñas, tokens ni datos reales de clientes.
