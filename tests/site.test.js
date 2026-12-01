const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { filtrarCatalogo, calcularTotalesCarrito, autenticarUsuarioDemo, crearProductoCatalogo } = require("../store-core.js");

const rootDir = path.resolve(__dirname, "..");

test("existen todas las paginas de KRONOS PC, Dockerfile y archivos base", () => {
  for (const file of ["index.html", "login.html", "checkout.html", "admin.html", "styles.css", "store-core.js", "app.js", "data/productos.json", "Dockerfile", "README.md"]) {
    assert.equal(fs.existsSync(path.join(rootDir, file)), true, `Falta ${file}`);
  }
  const indexHtml = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  assert.equal(indexHtml.includes("catalog-sidebar"), true);
  assert.equal(indexHtml.includes("showcase-section"), true);
  assert.equal(indexHtml.includes("site-footer"), true);
  const adminHtml = fs.readFileSync(path.join(rootDir, "admin.html"), "utf8");
  assert.equal(adminHtml.includes("Enviar"), true);
  assert.equal(adminHtml.includes("Entregar"), true);
  assert.equal(adminHtml.includes("Cancelar"), true);
});

test("catalogo JSON contiene 31 componentes/accesorios PC sin celulares y con imagenes reales", () => {
  const productos = JSON.parse(fs.readFileSync(path.join(rootDir, "data/productos.json"), "utf8"));
  assert.equal(productos.length, 31);
  assert.equal(fs.existsSync(path.join(rootDir, "assets/img/hero-setup.jpg")), true);
  assert.equal(fs.existsSync(path.join(rootDir, "assets/img/logo-kronos.jpg")), true);
  for (const p of productos) {
    assert.notEqual(p.categoria, "Celulares");
    assert.ok(p.precio > 0);
    assert.equal(fs.existsSync(path.join(rootDir, p.imagen)), true, `Falta imagen ${p.imagen}`);
  }
});

test("filtrarCatalogo filtra tarjetas graficas, procesadores, accesorios y ordena precios", () => {
  const productos = JSON.parse(fs.readFileSync(path.join(rootDir, "data/productos.json"), "utf8"));
  const gpus = filtrarCatalogo(productos, "Tarjetas Graficas", "", "price-asc");
  assert.equal(gpus.length, 4);
  assert.ok(gpus[0].precio <= gpus[1].precio);
  const acc = filtrarCatalogo(productos, "Accesorios", "mouse");
  assert.equal(acc.length, 5);
  const ryzen = filtrarCatalogo(productos, "Procesadores", "Ryzen");
  assert.equal(ryzen.length, 3);
});

test("calcularTotalesCarrito calcula total, subtotal, IGV y cupon UTP10", () => {
  const carrito = [
    { id: "GPU-01", nombre: "RTX 4060", precio: 1390.0, cantidad: 1 },
    { id: "SSD-01", nombre: "SSD 1TB", precio: 285.0, cantidad: 2 }
  ];
  const sinCupon = calcularTotalesCarrito(carrito);
  assert.equal(sinCupon.total, 1960.0);
  const conCupon = calcularTotalesCarrito(carrito, "UTP10");
  assert.equal(conCupon.descuento, 196.0);
  assert.equal(conCupon.total, 1764.0);
});

test("autenticarUsuarioDemo valida cuentas de cliente y admin", () => {
  const admin = autenticarUsuarioDemo("admin@kronospc.demo", "admin123");
  assert.equal(admin.rol, "admin");
  const cliente = autenticarUsuarioDemo("cliente@kronospc.demo", "cliente123");
  assert.equal(cliente.rol, "cliente");
  assert.equal(autenticarUsuarioDemo("x@demo.com", "bad"), null);
});

test("crearProductoCatalogo agrega producto PC desde vista Admin", () => {
  const base = JSON.parse(fs.readFileSync(path.join(rootDir, "data/productos.json"), "utf8"));
  const updated = crearProductoCatalogo(base, {
    nombre: "RTX 4070 Super",
    categoria: "Tarjetas Graficas",
    marca: "NVIDIA",
    precio: 2450,
    stock: 3,
    imagen: "assets/img/gpu-rtx.jpg",
    spec: "12GB GDDR6X"
  });
  assert.equal(updated.length, base.length + 1);
  assert.equal(updated[updated.length - 1].nombre, "RTX 4070 Super");
});

test("no existen tokens ni credenciales de nube expuestos", () => {
  for (const file of ["index.html", "login.html", "checkout.html", "admin.html", "store-core.js", "app.js"]) {
    const content = fs.readFileSync(path.join(rootDir, file), "utf8");
    assert.equal(/API_TOKEN\s*=|ghp_|AZURE_STATIC_WEB_APPS_API_TOKEN\s*=/i.test(content), false);
  }
});
