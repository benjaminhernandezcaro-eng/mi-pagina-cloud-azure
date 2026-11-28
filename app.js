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

const CUENTAS_DEMO = [
  { email: "cliente@andestech.demo", pass: "cliente123", nombre: "Cliente Demo", rol: "cliente" },
  { email: "admin@andestech.demo", pass: "admin123", nombre: "Benjamin (Admin)", rol: "admin" }
];

function filtrarCatalogo(lista, categoria, textoBusqueda, orden = "default") {
  const q = (textoBusqueda || "").trim().toLowerCase();
  const res = lista.filter((p) => {
    const okCat = categoria === "Todos" || p.categoria === categoria;
    const okTxt = !q || p.nombre.toLowerCase().includes(q) || p.marca.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q);
    return okCat && okTxt;
  });
  if (orden === "price-asc") return [...res].sort((a, b) => a.precio - b.precio);
  if (orden === "price-desc") return [...res].sort((a, b) => b.precio - a.precio);
  return res;
}

function calcularTotalesCarrito(carrito, cupon = "") {
  const bruto = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const aplicaDesc = cupon.trim().toUpperCase() === "UTP10";
  const descuento = aplicaDesc ? Number((bruto * 0.10).toFixed(2)) : 0;
  const total = Number((bruto - descuento).toFixed(2));
  const subtotal = Number((total / 1.18).toFixed(2));
  const igv = Number((total - subtotal).toFixed(2));
  return { subtotal, igv, descuento, total };
}

function autenticarUsuarioDemo(email, pass, cuentasExtra = []) {
  const todas = [...CUENTAS_DEMO, ...cuentasExtra];
  const user = todas.find((u) => u.email.toLowerCase() === (email || "").trim().toLowerCase() && u.pass === pass);
  if (!user) return null;
  return { email: user.email, nombre: user.nombre, rol: user.rol };
}

function crearProductoCatalogo(lista, nuevo) {
  const id = "PROD-" + String(lista.length + 1).padStart(2, "0");
  const item = {
    id,
    nombre: String(nuevo.nombre).trim(),
    categoria: nuevo.categoria,
    marca: String(nuevo.marca).trim(),
    precio: Number(nuevo.precio),
    stock: Number(nuevo.stock),
    spec: String(nuevo.spec).trim()
  };
  return [...lista, item];
}

function iconoCategoria(cat) {
  if (cat === "Celulares") {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>';
  }
  if (cat === "Graficas") {
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="8" cy="12" r="2.5"></circle><circle cx="16" cy="12" r="2.5"></circle></svg>';
  }
  return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect></svg>';
}

if (typeof document !== "undefined") {
  const LS_PRODS = "andestech_productos_v1";
  const LS_USER = "andestech_user_v1";
  const LS_ORDERS = "andestech_orders_v1";
  const LS_USERS_EXTRA = "andestech_users_extra_v1";

  let catalogo = JSON.parse(localStorage.getItem(LS_PRODS) || "null") || [...PRODUCTOS_RESPALDO];
  let usuarioActivo = JSON.parse(localStorage.getItem(LS_USER) || "null");
  let pedidos = JSON.parse(localStorage.getItem(LS_ORDERS) || "[]");
  let usuariosExtra = JSON.parse(localStorage.getItem(LS_USERS_EXTRA) || "[]");
  let categoriaActiva = "Todos";
  let ordenActivo = "default";
  let cuponActivo = "";
  let carrito = [];
  let adminVisible = Boolean(usuarioActivo && usuarioActivo.rol === "admin");

  const gridEl = document.getElementById("catalog-grid");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartToggle = document.getElementById("cart-toggle");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartItemsEl = document.getElementById("cart-items");
  const cartCountEl = document.getElementById("cart-count");
  const cartMiniTotalEl = document.getElementById("cart-mini-total");
  const subtotalEl = document.getElementById("subtotal-val");
  const igvEl = document.getElementById("igv-val");
  const discountRowEl = document.getElementById("discount-row");
  const discountValEl = document.getElementById("discount-val");
  const totalEl = document.getElementById("total-val");
  const checkoutBtn = document.getElementById("checkout-btn");
  const clearBtn = document.getElementById("clear-btn");
  const feedbackEl = document.getElementById("order-feedback");
  const couponInput = document.getElementById("coupon-input");
  const applyCouponBtn = document.getElementById("apply-coupon-btn");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");

  const authBtn = document.getElementById("auth-btn");
  const logoutBtn = document.getElementById("logout-btn");
  const adminNavBtn = document.getElementById("admin-nav-btn");
  const authModal = document.getElementById("auth-modal");
  const closeAuthBtn = document.getElementById("close-auth-btn");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const authError = document.getElementById("auth-error");

  const adminSection = document.getElementById("admin-section");
  const adminForm = document.getElementById("admin-product-form");
  const adminInvBody = document.getElementById("admin-inventory-body");
  const adminOrdersBody = document.getElementById("admin-orders-body");

  function showToast(msg) {
    const box = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function saveState() {
    localStorage.setItem(LS_PRODS, JSON.stringify(catalogo));
    localStorage.setItem(LS_ORDERS, JSON.stringify(pedidos));
    if (usuarioActivo) localStorage.setItem(LS_USER, JSON.stringify(usuarioActivo));
    else localStorage.removeItem(LS_USER);
  }

  function openCart() {
    cartDrawer.classList.add("open");
    cartBackdrop.classList.remove("hidden");
  }
  function closeCart() {
    cartDrawer.classList.remove("open");
    cartBackdrop.classList.add("hidden");
  }

  function updateAuthUI() {
    const statOrd = document.getElementById("stat-orders");
    if (statOrd) statOrd.textContent = String(pedidos.length);
    if (usuarioActivo) {
      authBtn.textContent = `${usuarioActivo.nombre}`;
      logoutBtn.classList.remove("hidden");
      if (usuarioActivo.rol === "admin") {
        adminNavBtn.classList.remove("hidden");
      } else {
        adminNavBtn.classList.add("hidden");
        adminVisible = false;
      }
    } else {
      authBtn.textContent = "Iniciar sesion";
      logoutBtn.classList.add("hidden");
      adminNavBtn.classList.add("hidden");
      adminVisible = false;
    }
    adminSection.classList.toggle("hidden", !adminVisible);
    renderAdmin();
  }

  function renderCatalogo() {
    const filtrados = filtrarCatalogo(catalogo, categoriaActiva, searchInput.value, ordenActivo);
    document.getElementById("stat-products").textContent = String(catalogo.length);
    if (filtrados.length === 0) {
      gridEl.innerHTML = "<p class=\"empty-cart\">No se encontraron productos con ese criterio.</p>";
      return;
    }
    gridEl.innerHTML = filtrados.map((p, idx) => `
      <article class="product-card" style="animation-delay: ${Math.min(idx * 45, 320)}ms">
        <div>
          <div class="card-top-row">
            <span class="cat-badge">${p.categoria}</span>
            <span class="icon-box">${iconoCategoria(p.categoria)}</span>
          </div>
          <h3>${p.nombre}</h3>
          <p class="brand-label">${p.marca} · Stock: ${p.stock}</p>
          <p class="spec-text">${p.spec}</p>
        </div>
        <div class="card-bottom">
          <span class="price">S/ ${Number(p.precio).toFixed(2)}</span>
          <button class="btn primary add-btn" data-id="${p.id}" type="button" ${p.stock <= 0 ? "disabled" : ""}>
            ${p.stock > 0 ? "Agregar" : "Agotado"}
          </button>
        </div>
      </article>
    `).join("");

    document.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = catalogo.find((x) => x.id === btn.getAttribute("data-id"));
        if (!prod || prod.stock <= 0) return;
        const existente = carrito.find((c) => c.id === prod.id);
        if (existente) {
          if (existente.cantidad < prod.stock) existente.cantidad += 1;
        } else {
          carrito.push({ id: prod.id, nombre: prod.nombre, precio: Number(prod.precio), cantidad: 1 });
        }
        feedbackEl.textContent = "";
        cartToggle.classList.remove("bump");
        void cartToggle.offsetWidth;
        cartToggle.classList.add("bump");
        renderCarrito();
        showToast(`Agregado: ${prod.nombre}`);
      });
    });
  }

  function renderCarrito() {
    const count = carrito.reduce((acc, c) => acc + c.cantidad, 0);
    const { subtotal, igv, descuento, total } = calcularTotalesCarrito(carrito, cuponActivo);
    cartCountEl.textContent = String(count);
    cartMiniTotalEl.textContent = total.toFixed(2);
    subtotalEl.textContent = `S/ ${subtotal.toFixed(2)}`;
    igvEl.textContent = `S/ ${igv.toFixed(2)}`;
    totalEl.textContent = `S/ ${total.toFixed(2)}`;
    if (descuento > 0) {
      discountRowEl.classList.remove("hidden");
      discountValEl.textContent = `- S/ ${descuento.toFixed(2)}`;
    } else {
      discountRowEl.classList.add("hidden");
    }
    checkoutBtn.disabled = carrito.length === 0;

    if (carrito.length === 0) {
      cartItemsEl.innerHTML = "<p class=\"empty-cart\">Tu carrito esta vacio. Agrega celulares o componentes.</p>";
      return;
    }

    cartItemsEl.innerHTML = carrito.map((c) => `
      <div class="cart-row">
        <div>
          <strong>${c.nombre}</strong>
          <div class="brand-label">S/ ${(c.precio * c.cantidad).toFixed(2)}</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn dec-btn" data-id="${c.id}" type="button">-</button>
          <span>${c.cantidad}</span>
          <button class="qty-btn inc-btn" data-id="${c.id}" type="button">+</button>
        </div>
      </div>
    `).join("");

    document.querySelectorAll(".dec-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const it = carrito.find((x) => x.id === b.getAttribute("data-id"));
        if (!it) return;
        it.cantidad -= 1;
        if (it.cantidad <= 0) carrito = carrito.filter((x) => x.id !== it.id);
        renderCarrito();
      });
    });
    document.querySelectorAll(".inc-btn").forEach((b) => {
      b.addEventListener("click", () => {
        const it = carrito.find((x) => x.id === b.getAttribute("data-id"));
        const prod = catalogo.find((x) => x.id === b.getAttribute("data-id"));
        if (it && prod && it.cantidad < prod.stock) it.cantidad += 1;
        renderCarrito();
      });
    });
  }

  function renderAdmin() {
    if (!adminVisible) return;
    document.getElementById("kpi-prod-count").textContent = String(catalogo.length);
    document.getElementById("kpi-stock-total").textContent = String(catalogo.reduce((a, p) => a + Number(p.stock), 0));
    document.getElementById("kpi-orders-count").textContent = String(pedidos.length);
    const rev = pedidos.reduce((a, o) => a + Number(o.total), 0);
    document.getElementById("kpi-revenue").textContent = `S/ ${rev.toFixed(2)}`;

    adminInvBody.innerHTML = catalogo.map((p) => `
      <tr>
        <td>${p.nombre}</td>
        <td>S/ ${Number(p.precio).toFixed(2)}</td>
        <td>${p.stock}</td>
        <td>
          <button class="mini-btn add-stk" data-id="${p.id}" type="button">+1</button>
          <button class="mini-btn del del-prod" data-id="${p.id}" type="button">Borrar</button>
        </td>
      </tr>
    `).join("");

    document.querySelectorAll(".add-stk").forEach((b) => {
      b.addEventListener("click", () => {
        const pr = catalogo.find((x) => x.id === b.getAttribute("data-id"));
        if (pr) { pr.stock += 1; saveState(); renderCatalogo(); renderAdmin(); }
      });
    });
    document.querySelectorAll(".del-prod").forEach((b) => {
      b.addEventListener("click", () => {
        catalogo = catalogo.filter((x) => x.id !== b.getAttribute("data-id"));
        saveState(); renderCatalogo(); renderAdmin();
        showToast("Producto eliminado del catalogo");
      });
    });

    if (pedidos.length === 0) {
      adminOrdersBody.innerHTML = '<tr><td colspan="6" class="empty-cell">Aun no hay pedidos confirmados en esta sesion.</td></tr>';
    } else {
      adminOrdersBody.innerHTML = pedidos.map((o) => `
        <tr>
          <td>${o.codigo}</td>
          <td>${o.cliente}</td>
          <td>${o.items}</td>
          <td>S/ ${o.total.toFixed(2)}</td>
          <td>${o.estado}</td>
          <td><button class="mini-btn next-ord" data-id="${o.codigo}" type="button">Avanzar</button></td>
        </tr>
      `).join("");
      document.querySelectorAll(".next-ord").forEach((b) => {
        b.addEventListener("click", () => {
          const ord = pedidos.find((x) => x.codigo === b.getAttribute("data-id"));
          if (ord) {
            ord.estado = ord.estado === "Pendiente" ? "Enviado" : "Entregado";
            saveState(); renderAdmin();
          }
        });
      });
    }
  }

  // Events
  cartToggle.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      categoriaActiva = btn.getAttribute("data-cat");
      renderCatalogo();
    });
  });

  searchInput.addEventListener("input", renderCatalogo);
  sortSelect.addEventListener("change", () => { ordenActivo = sortSelect.value; renderCatalogo(); });

  applyCouponBtn.addEventListener("click", () => {
    cuponActivo = couponInput.value;
    renderCarrito();
    if (cuponActivo.trim().toUpperCase() === "UTP10") showToast("Cupon UTP10 aplicado (10% dscto)");
    else showToast("Cupon no valido (prueba UTP10)");
  });

  clearBtn.addEventListener("click", () => { carrito = []; feedbackEl.textContent = ""; renderCarrito(); });

  checkoutBtn.addEventListener("click", () => {
    if (!usuarioActivo) {
      closeCart();
      authModal.classList.remove("hidden");
      showToast("Inicia sesion para confirmar tu compra");
      return;
    }
    const { total } = calcularTotalesCarrito(carrito, cuponActivo);
    const codigo = "PED-" + Math.floor(1000 + Math.random() * 9000);
    const itemsCount = carrito.reduce((a, c) => a + c.cantidad, 0);
    carrito.forEach((c) => {
      const pr = catalogo.find((x) => x.id === c.id);
      if (pr) pr.stock = Math.max(0, pr.stock - c.cantidad);
    });
    pedidos.unshift({ codigo, cliente: usuarioActivo.nombre, items: itemsCount, total, estado: "Pendiente" });
    carrito = [];
    cuponActivo = "";
    couponInput.value = "";
    saveState();
    renderCarrito();
    renderCatalogo();
    updateAuthUI();
    feedbackEl.textContent = `Pedido ${codigo} confirmado por S/ ${total.toFixed(2)}.`;
    showToast(`Compra ${codigo} registrada!`);
  });

  // Auth modal & tabs
  authBtn.addEventListener("click", () => {
    if (!usuarioActivo) { authError.textContent = ""; authModal.classList.remove("hidden"); }
  });
  closeAuthBtn.addEventListener("click", () => authModal.classList.add("hidden"));
  logoutBtn.addEventListener("click", () => {
    usuarioActivo = null; saveState(); updateAuthUI(); showToast("Sesion cerrada");
  });
  adminNavBtn.addEventListener("click", () => {
    adminVisible = !adminVisible; updateAuthUI();
    if (adminVisible) adminSection.scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("hero-demo-admin").addEventListener("click", () => {
    usuarioActivo = { email: "admin@andestech.demo", nombre: "Benjamin (Admin)", rol: "admin" };
    adminVisible = true;
    saveState(); updateAuthUI();
    adminSection.scrollIntoView({ behavior: "smooth" });
    showToast("Modo Administrador activado");
  });

  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const isLogin = tab.getAttribute("data-tab") === "login";
      loginForm.classList.toggle("hidden", !isLogin);
      registerForm.classList.toggle("hidden", isLogin);
      authError.textContent = "";
    });
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = autenticarUsuarioDemo(document.getElementById("login-email").value, document.getElementById("login-pass").value, usuariosExtra);
    if (!u) { authError.textContent = "Credenciales incorrectas. Usa los botones demo."; return; }
    usuarioActivo = u;
    adminVisible = u.rol === "admin";
    saveState(); updateAuthUI();
    authModal.classList.add("hidden");
    showToast(`Bienvenido, ${u.nombre}`);
  });

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const pass = document.getElementById("reg-pass").value;
    usuariosExtra.push({ nombre, email, pass, rol: "cliente" });
    localStorage.setItem(LS_USERS_EXTRA, JSON.stringify(usuariosExtra));
    usuarioActivo = { nombre, email, rol: "cliente" };
    adminVisible = false;
    saveState(); updateAuthUI();
    authModal.classList.add("hidden");
    showToast(`Cuenta creada: ${nombre}`);
  });

  document.getElementById("quick-client-btn").addEventListener("click", () => {
    usuarioActivo = { email: "cliente@andestech.demo", nombre: "Cliente Demo", rol: "cliente" };
    adminVisible = false;
    saveState(); updateAuthUI();
    authModal.classList.add("hidden");
    showToast("Sesion iniciada como Cliente Demo");
  });

  document.getElementById("quick-admin-btn").addEventListener("click", () => {
    usuarioActivo = { email: "admin@andestech.demo", nombre: "Benjamin (Admin)", rol: "admin" };
    adminVisible = true;
    saveState(); updateAuthUI();
    authModal.classList.add("hidden");
    adminSection.scrollIntoView({ behavior: "smooth" });
    showToast("Sesion iniciada como Admin");
  });

  // Admin CRUD
  adminForm.addEventListener("submit", (e) => {
    e.preventDefault();
    catalogo = crearProductoCatalogo(catalogo, {
      nombre: document.getElementById("prod-name").value,
      categoria: document.getElementById("prod-cat").value,
      marca: document.getElementById("prod-brand").value,
      precio: document.getElementById("prod-price").value,
      stock: document.getElementById("prod-stock").value,
      spec: document.getElementById("prod-spec").value,
    });
    saveState(); renderCatalogo(); renderAdmin();
    adminForm.reset();
    showToast("Producto agregado al catalogo");
  });

  document.getElementById("reset-catalog-btn").addEventListener("click", () => {
    catalogo = [...PRODUCTOS_RESPALDO];
    saveState(); renderCatalogo(); renderAdmin();
    showToast("Catalogo restaurado");
  });
  document.getElementById("close-admin-btn").addEventListener("click", () => {
    adminVisible = false; updateAuthUI();
  });

  // Render immediately so cards appear instantly
  renderCatalogo();
  renderCarrito();
  updateAuthUI();

  if (!localStorage.getItem(LS_PRODS)) {
    fetch("./data/productos.json")
      .then((r) => (r.ok ? r.json() : PRODUCTOS_RESPALDO))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          catalogo = data;
          renderCatalogo();
          renderAdmin();
        }
      })
      .catch(() => {});
  }
}

if (typeof module !== "undefined") {
  module.exports = { filtrarCatalogo, calcularTotalesCarrito, autenticarUsuarioDemo, crearProductoCatalogo };
}
