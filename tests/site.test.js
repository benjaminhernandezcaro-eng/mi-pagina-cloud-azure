const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { filtrarCatalogo, calcularTotalesCarrito } = require("../app.js");

const rootDir = path.resolve(__dirname, "..");

test("existen archivos principales de AndesTech Store y Dockerfile", () => {
  for (const file of ["index.html", "styles.css", "app.js", "data/productos.json", "Dockerfile", "README.md"]) {
    assert.equal(fs.existsSync(path.join(rootDir, file)), true, `Falta ${file}`);
  }
});

test("catalogo JSON contiene productos tecnologicos validos", () => {
  const raw = fs.readFileSync(path.join(rootDir, "data/productos.json"), "utf8");
  const productos = JSON.parse(raw);
  assert.equal(productos.length, 8);
  for (const p of productos) {
    assert.ok(p.id && p.nombre && p.categoria);
    assert.ok(p.precio > 0, `Precio invalido en ${p.id}`);
  }
});

test("filtrarCatalogo filtra por categoria y busqueda de marca/GPU", () => {
  const productos = JSON.parse(fs.readFileSync(path.join(rootDir, "data/productos.json"), "utf8"));
  const graficas = filtrarCatalogo(productos, "Graficas", "");
  assert.equal(graficas.length, 2);
  const rtx = filtrarCatalogo(productos, "Todos", "RTX");
  assert.equal(rtx.length, 1);
  assert.equal(rtx[0].id, "GPU-01");
});

test("calcularTotalesCarrito calcula correctamente total, subtotal e IGV", () => {
  const carrito = [
    { id: "GPU-01", nombre: "GeForce RTX 4060", precio: 1390.0, cantidad: 1 },
    { id: "PC-02", nombre: "SSD NVMe 1TB", precio: 285.0, cantidad: 2 }
  ];
  const res = calcularTotalesCarrito(carrito);
  assert.equal(res.total, 1960.0);
  assert.equal(Number((res.subtotal + res.igv).toFixed(2)), 1960.0);
});

test("no existen credenciales o secretos expuestos en el repositorio", () => {
  for (const file of ["index.html", "styles.css", "app.js", "data/productos.json"]) {
    const content = fs.readFileSync(path.join(rootDir, file), "utf8");
    assert.equal(/API_TOKEN\s*=|password\s*=|ghp_|AZURE_STATIC_WEB_APPS_API_TOKEN\s*=/i.test(content), false);
  }
});
