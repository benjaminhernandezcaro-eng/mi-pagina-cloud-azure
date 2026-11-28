const PRODUCTOS_RESPALDO = [
  { id: "CEL-01", nombre: "Galaxy A55 5G 256GB", categoria: "Celulares", marca: "Samsung", precio: 1499.00, stock: 8, spec: "Pantalla AMOLED 6.6\", 8GB RAM, 5G" },
  { id: "CEL-02", nombre: "Redmi Note 13 Pro 256GB", categoria: "Celulares", marca: "Xiaomi", precio: 1099.00, stock: 12, spec: "Camara 200MP, Carga rapida 67W" },
  { id: "GPU-01", nombre: "GeForce RTX 4060 8GB GDDR6", categoria: "Graficas", marca: "NVIDIA / ASUS", precio: 1390.00, stock: 5, spec: "DLSS 3, Ray Tracing, Dual Fan" },
  { id: "GPU-02", nombre: "Radeon RX 7600 8GB OC", categoria: "Graficas", marca: "AMD / Gigabyte", precio: 1180.00, stock: 4, spec: "Arquitectura RDNA 3, PCIe 4.0" },
  { id: "PC-01", nombre: "Procesador Ryzen 5 7600", categoria: "Componentes PC", marca: "AMD", precio: 890.00, stock: 7, spec: "6 nucleos, 12 hilos, Socket AM5" },
  { id: "PC-02", nombre: "SSD NVMe 1TB PCIe 4.0", categoria: "Componentes PC", marca: "Kingston", precio: 285.00, stock: 15, spec: "Lectura 3500 MB/s, M.2 2280" },
  { id: "PC-03", nombre: "Memoria RAM 16GB DDR5 5600MHz", categoria: "Componentes PC", marca: "Corsair", precio: 260.00, stock: 10, spec: "Perfil XMP, disipador aluminio" },
  { id: "ACC-01", nombre: "Monitor Gamer 24\" 165Hz IPS", categoria: "Componentes PC", marca: "LG UltraGear", precio: 680.00, stock: 6, spec: "1ms MBR, FreeSync, HDMI/DP" }
];

function filtrarCatalogo(lista, categoria, textoBusqueda) {
  const q = (textoBusqueda || "").trim().toLowerCase();
  return lista.filter((p) => {
    const okCat = categoria === "Todos" || p.categoria === categoria;
    const okTxt = !q || p.nombre.toLowerCase().includes(q) || p.marca.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q);
    return okCat && okTxt;
  });
}

function calcularTotalesCarrito(carrito) {
  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const subtotal = Number((total / 1.18).toFixed(2));
  const igv = Number((total - subtotal).toFixed(2));
  return { subtotal, igv, total: Number(total.toFixed(2)) };
}

if (typeof document !== "undefined") {
  let catalogo = PRODUCTOS_RESPALDO;
  let categoriaActiva = "Todos";
  let carrito = [];

  const gridEl = document.getElementById("catalog-grid");
  const cartItemsEl = document.getElementById("cart-items");
  const cartCountEl = document.getElementById("cart-count");
  const cartMiniTotalEl = document.getElementById("cart-mini-total");
  const subtotalEl = document.getElementById("subtotal-val");
  const igvEl = document.getElementById("igv-val");
  const totalEl = document.getElementById("total-val");
  const checkoutBtn = document.getElementById("checkout-btn");
  const clearBtn = document.getElementById("clear-btn");
  const feedbackEl = document.getElementById("order-feedback");
  const searchInput = document.getElementById("search-input");
  const statProducts = document.getElementById("stat-products");

  function renderCatalogo() {
    const filtrados = filtrarCatalogo(catalogo, categoriaActiva, searchInput.value);
    if (statProducts) statProducts.textContent = String(catalogo.length);
    if (filtrados.length === 0) {
      gridEl.innerHTML = "<p class=\"empty-cart\">No se encontraron productos con ese criterio.</p>";
      return;
    }
    gridEl.innerHTML = filtrados.map((p) => `
      <article class="product-card">
        <div>
          <span class="cat-badge">${p.categoria}</span>
          <h3>${p.nombre}</h3>
          <p class="brand-label">${p.marca} · Stock: ${p.stock}</p>
          <p class="spec-text">${p.spec}</p>
        </div>
        <div class="card-bottom">
          <span class="price">S/ ${p.precio.toFixed(2)}</span>
          <button class="btn primary add-btn" data-id="${p.id}" type="button">Agregar</button>
        </div>
      </article>
    `).join("");

    document.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = catalogo.find((x) => x.id === btn.getAttribute("data-id"));
        if (!prod) return;
        const existente = carrito.find((c) => c.id === prod.id);
        if (existente) {
          existente.cantidad += 1;
        } else {
          carrito.push({ id: prod.id, nombre: prod.nombre, precio: prod.precio, cantidad: 1 });
        }
        feedbackEl.textContent = "";
        renderCarrito();
      });
    });
  }

  function renderCarrito() {
    const count = carrito.reduce((acc, c) => acc + c.cantidad, 0);
    const { subtotal, igv, total } = calcularTotalesCarrito(carrito);
    cartCountEl.textContent = String(count);
    cartMiniTotalEl.textContent = total.toFixed(2);
    subtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
    igvEl.textContent = `S/ ${igv.toFixed(2)}`;
    totalEl.textContent = `S/ ${total.toFixed(2)}`;
    checkoutBtn.disabled = carrito.length === 0;

    if (carrito.length === 0) {
      cartItemsEl.innerHTML = "<p class=\"empty-cart\">Aun no agregaste productos al carrito.</p>";
      return;
    }

    cartItemsEl.innerHTML = carrito.map((c) => `
      <div class="cart-row">
        <span>${c.nombre} (x${c.cantidad})</span>
        <span>S/ ${(c.precio * c.cantidad).toFixed(2)} <button class="rm-btn" data-id="${c.id}" title="Quitar">X</button></span>
      </div>
    `).join("");

    document.querySelectorAll(".rm-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        carrito = carrito.filter((c) => c.id !== btn.getAttribute("data-id"));
        renderCarrito();
      });
    });
  }

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      categoriaActiva = btn.getAttribute("data-cat");
      renderCatalogo();
    });
  });

  searchInput.addEventListener("input", renderCatalogo);

  clearBtn.addEventListener("click", () => {
    carrito = [];
    feedbackEl.textContent = "";
    renderCarrito();
  });

  checkoutBtn.addEventListener("click", () => {
    const { total } = calcularTotalesCarrito(carrito);
    const code = "PED-" + Math.floor(1000 + Math.random() * 9000);
    feedbackEl.textContent = `Pedido demo ${code} registrado por S/ ${total.toFixed(2)}.`;
    carrito = [];
    renderCarrito();
  });

  renderCatalogo();

  fetch("./data/productos.json")
    .then((r) => (r.ok ? r.json() : PRODUCTOS_RESPALDO))
    .then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        catalogo = data;
        renderCatalogo();
      }
    })
    .catch(() => {});
}

if (typeof module !== "undefined") {
  module.exports = { filtrarCatalogo, calcularTotalesCarrito };
}
