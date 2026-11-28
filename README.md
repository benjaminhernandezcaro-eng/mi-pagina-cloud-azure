# AndesTech Store — Tienda Web Interactiva (Celulares y Hardware PC)

Tienda web moderna con catalogo tecnologico, animaciones, carrito lateral desplegable, cupon de descuento (`UTP10`), inicio de sesion (Cliente / Admin) y panel de administracion en vivo.

## Funcionalidades principales
- **Catalogo dinamico:** celulares, tarjetas graficas y componentes PC con filtros, busqueda y ordenamiento por precio.
- **Carrito lateral (Drawer):** control de cantidades (`-` / `+`), calculo automatico de subtotal, IGV (`18%`), cupon `UTP10` (`10%`) y confirmacion de pedido.
- **Inicio de sesion y registro demo:**
  - Cliente demo: `cliente@andestech.demo` / `cliente123`
  - Administrador demo: `admin@andestech.demo` / `admin123`
- **Panel Admin:** KPIs en tiempo real, agregar/eliminar productos, sumar stock y gestionar pedidos recibidos.

## Aplicacion de las 3 guias del curso
1. **Guia 2 (Git y GitHub):** ramas `feature/*`, commits descriptivos, `CHANGELOG.md`, `SECURITY.md`, plantilla de PR y datos ficticios en `data/productos.json`.
2. **Guia 1 (GitHub Actions):** `.github/workflows/ci.yml` (7 pruebas unitarias automaticas en cada `push`), `diagnostico.yml` (`workflow_dispatch`) y `pages.yml`.
3. **Guia 3 (Docker y Nube Azure):** `Dockerfile` con `nginx:1.27-alpine` y `.github/workflows/azure-deploy.yml` listo para Azure Static Web Apps.

## Prueba local
```bash
npm test
python -m http.server 8080
```
Abrir `http://localhost:8080`.
