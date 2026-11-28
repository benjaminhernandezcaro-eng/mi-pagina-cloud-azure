const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { filtrarCatalogo, calcularTotalesCarrito, autenticarUsuarioDemo, crearProductoCatalogo } = require("../app.js");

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

test("filtrarCatalogo filtra por categoria, busqueda y orden de precio", () => {
  const productos = JSON.parse(fs.readFileSync(path.join(rootDir, "data/productos.json"), "utf8"));
  const graficas = filtrarCatalogo(productos, "Graficas", "", "price-asc");
  assert.equal(graficas.length, 2);
  assert.ok(graficas[0].precio <= graficas[1].precio);
  const rtx = filtrarCatalogo(productos, "Todos", "RTX");
  assert.equal(rtx.length, 1);
  assert.equal(rtx[0].id, "GPU-01");
});

test("calcularTotalesCarrito calcula total, subtotal, IGV y cupon UTP10", () => {
  const carrito = [
    { id: "GPU-01", nombre: "GeForce RTX 4060", precio: 1390.0, cantidad: 1 },
    { id: "PC-02", nombre: "SSD NVMe 1TB", precio: 285.0, cantidad: 2 }
  ];
  const sinCupon = calcularTotalesCarrito(carrito);
  assert.equal(sinCupon.total, 1960.0);
  const conCupon = calcularTotalesCarrito(carrito, "UTP10");
  assert.equal(conCupon.descuento, 196.0);
  assert.equal(conCupon.total, 1764.0);
});

test("autenticarUsuarioDemo valida roles cliente y admin correctamente", () => {
  const admin = autenticarUsuarioDemo("admin@andestech.demo", "admin123");
  assert.equal(admin.rol, "admin");
  const cliente = autenticarUsuarioDemo("cliente@andestech.demo", "cliente123");
  assert.equal(cliente.rol, "cliente");
  assert.equal(autenticarUsuarioDemo("otro@demo.com", "mal"), null);
});

test("crearProductoCatalogo agrega producto valido desde panel admin", () => {
  const base = JSON.parse(fs.readFileSync(path.join(rootDir, "data/productos.json"), "utf8"));
  const nuevo = crearProductoCatalogo(base, {
    nombre: "RTX 4070 Super",
    categoria: "Graficas",
    marca: "NVIDIA",
    precio: 2450,
    stock: 3,
    spec: "12GB GDDR6X"
  });
  assert.equal(nuevo.length, base.length + 1);
  assert.equal(nuevo[nuevo.length - 1].nombre, "RTX 4070 Super");
});

test("no existen tokens reales ni secretos de Azure expuestos en archivos", () => {
  for (const file of ["index.html", "styles.css", "app.js", "data/productos.json"]) {
    const content = fs.readFileSync(path.join(rootDir, file), "utf8");
    assert.equal(/API_TOKEN\s*=|ghp_|AZURE_STATIC_WEB_APPS_API_TOKEN\s*=/i.test(content), false);
  }
});
