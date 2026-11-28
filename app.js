let categoriaActiva = "Todos";
let ordenActivo = "default";

const gridEl = document.getElementById("catalog-grid");
const countEl = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");

const drawer = document.getElementById("cart-drawer");
const backdrop = document.getElementById("cart-backdrop");
const openDrawerBtn = document.getElementById("open-drawer-btn");
const closeDrawerBtn = document.getElementById("close-drawer-btn");

function getCatalogo() {
  return getStore(KEYS.prods, [...PRODUCTOS_BASE]);
}

function openDrawer() {
  renderDrawer();
  drawer.classList.add("open");
  backdrop.classList.remove("hidden");
}

function closeDrawer() {
  drawer.classList.remove("open");
  backdrop.classList.add("hidden");
}

function renderCatalogo() {
  const prods = getCatalogo();
  const list = filtrarCatalogo(prods, categoriaActiva, searchInput.value, ordenActivo);
  if (countEl) countEl.textContent = `${list.length} producto${list.length === 1 ? "" : "s"}`;

  if (list.length === 0) {
    gridEl.innerHTML = '<p class="brand-meta">No se encontraron componentes con ese criterio.</p>';
    return;
  }

  gridEl.innerHTML = list.map((p) => `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
        <span class="cat-chip">${p.categoria}</span>
      </div>
      <div class="product-body">
        <div>
          <h3>${p.nombre}</h3>
          <p class="brand-meta">${p.marca} · Stock: ${p.stock}</p>
          <p class="spec-line">${p.spec}</p>
        </div>
        <div class="product-foot">
          <span class="price">S/ ${Number(p.precio).toFixed(2)}</span>
          <button class="btn primary add-btn" data-id="${p.id}" type="button" ${p.stock <= 0 ? "disabled" : ""}>
            ${p.stock > 0 ? "Agregar" : "Agotado"}
          </button>
        </div>
      </div>
    </article>
  `).join("");

  gridEl.querySelectorAll(".add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prod = getCatalogo().find((x) => x.id === btn.dataset.id);
      if (!prod || prod.stock <= 0) return;
      const cart = getStore(KEYS.cart, []);
      const ex = cart.find((c) => c.id === prod.id);
      if (ex) {
        if (ex.cantidad < prod.stock) ex.cantidad += 1;
      } else {
        cart.push({ id: prod.id, nombre: prod.nombre, precio: Number(prod.precio), imagen: prod.imagen, cantidad: 1 });
      }
      setStore(KEYS.cart, cart);
      renderNavbarState();
      renderDrawer();
      openDrawerBtn.classList.remove("bump");
      void openDrawerBtn.offsetWidth;
      openDrawerBtn.classList.add("bump");
      showToast(`Agregado: ${prod.nombre}`);
    });
  });
}

function renderDrawer() {
  const cart = getStore(KEYS.cart, []);
  const itemsEl = document.getElementById("drawer-items");
  const totalEl = document.getElementById("drawer-total");
  const { total } = calcularTotalesCarrito(cart);
  totalEl.textContent = `S/ ${total.toFixed(2)}`;

  if (cart.length === 0) {
    itemsEl.innerHTML = '<p class="brand-meta">Aun no agregas productos al carrito.</p>';
    return;
  }

  itemsEl.innerHTML = cart.map((c) => `
    <div class="cart-mini-row">
      <img src="${c.imagen}" alt="">
      <div class="cart-mini-info">
        <strong>${c.nombre}</strong>
        <div class="brand-meta">S/ ${(c.precio * c.cantidad).toFixed(2)}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn dec-d" data-id="${c.id}" type="button">-</button>
        <span>${c.cantidad}</span>
        <button class="qty-btn inc-d" data-id="${c.id}" type="button">+</button>
      </div>
    </div>
  `).join("");

  itemsEl.querySelectorAll(".dec-d").forEach((b) => {
    b.onclick = () => {
      let cart = getStore(KEYS.cart, []);
      const it = cart.find((x) => x.id === b.dataset.id);
      if (it) it.cantidad -= 1;
      cart = cart.filter((x) => x.cantidad > 0);
      setStore(KEYS.cart, cart);
      renderNavbarState();
      renderDrawer();
    };
  });

  itemsEl.querySelectorAll(".inc-d").forEach((b) => {
    b.onclick = () => {
      const cart = getStore(KEYS.cart, []);
      const it = cart.find((x) => x.id === b.dataset.id);
      const pr = getCatalogo().find((x) => x.id === b.dataset.id);
      if (it && pr && it.cantidad < pr.stock) it.cantidad += 1;
      setStore(KEYS.cart, cart);
      renderNavbarState();
      renderDrawer();
    };
  });
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    categoriaActiva = btn.dataset.cat;
    renderCatalogo();
  });
});

searchInput.addEventListener("input", renderCatalogo);
sortSelect.addEventListener("change", () => { ordenActivo = sortSelect.value; renderCatalogo(); });
openDrawerBtn.addEventListener("click", openDrawer);
closeDrawerBtn.addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
document.getElementById("clear-drawer-btn").addEventListener("click", () => {
  setStore(KEYS.cart, []);
  renderNavbarState();
  renderDrawer();
});

renderNavbarState();
renderCatalogo();
