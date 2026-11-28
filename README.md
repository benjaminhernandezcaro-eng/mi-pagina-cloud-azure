# KRONOS PC — Tienda Web de Hardware y Accesorios de Computo

Tienda web especializada en tarjetas graficas RTX/Radeon, procesadores Ryzen, memoria RAM, almacenamiento SSD, cases, fuentes y accesorios gamer.

## Vistas implementadas
- **`index.html` (Vista Cliente):** catalogo con imagenes reales, barra de categorias, buscador, ordenamiento por precio y carrito lateral rapido.
- **`login.html` (Acceso):** inicio de sesion y creacion de cuenta con seleccion de rol (Cliente o Administrador).
  - Cliente demo: `cliente@kronospc.demo` / `cliente123`
  - Admin demo: `admin@kronospc.demo` / `admin123`
- **`checkout.html` (Finalizar Compra):** revision completa de productos del carrito, cupon `UTP10` (`10%`), resumen de IGV y formulario de envio/pago simulado.
- **`admin.html` (Panel Administrador):** KPIs de inventario y ventas, formulario para agregar productos con imagen, ajuste rapido de stock y gestion de pedidos.

## Integracion con las 3 guias del curso
1. **Guia 2 (Git y GitHub):** ramas `feature/*`, commits claros, `CHANGELOG.md`, `SECURITY.md` y plantilla de PR.
2. **Guia 1 (GitHub Actions):** `.github/workflows/ci.yml` (7 pruebas unitarias en `push`/`pull_request`) y `diagnostico.yml` (`workflow_dispatch`).
3. **Guia 3 (Docker y Nube Azure):** `Dockerfile` con `nginx:1.27-alpine` y `.github/workflows/azure-deploy.yml` para Azure Static Web Apps.

## Prueba local
```bash
npm test
python -m http.server 8080
```
Abrir `http://localhost:8080`.
