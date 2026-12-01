const PRODUCTOS_BASE = [
  // Tarjetas Graficas (2 originales + 2 nuevas = 4)
  { id: "GPU-01", nombre: "NVIDIA GeForce RTX 4060 8GB", categoria: "Tarjetas Graficas", marca: "ASUS Dual", precio: 1390.00, stock: 5, imagen: "assets/img/gpu-rtx.jpg", spec: "8GB GDDR6, DLSS 3, Ray Tracing" },
  { id: "GPU-02", nombre: "AMD Radeon RX 7600 8GB OC", categoria: "Tarjetas Graficas", marca: "Gigabyte", precio: 1180.00, stock: 4, imagen: "assets/img/gpu-rx.jpg", spec: "8GB GDDR6, RDNA 3, Triple Fan" },
  { id: "GPU-03", nombre: "NVIDIA GeForce RTX 4070 Super 12GB", categoria: "Tarjetas Graficas", marca: "MSI Ventus 2X", precio: 2590.00, stock: 3, imagen: "assets/img/gpu-rtx.jpg", spec: "12GB GDDR6X, DLSS 3.5, 1440p Ultra" },
  { id: "GPU-04", nombre: "AMD Radeon RX 7800 XT 16GB", categoria: "Tarjetas Graficas", marca: "Sapphire Pulse", precio: 2290.00, stock: 4, imagen: "assets/img/gpu-rx.jpg", spec: "16GB GDDR6, RDNA 3, Doble BIOS" },

  // Procesadores (2 originales + 2 nuevos = 4)
  { id: "CPU-01", nombre: "AMD Ryzen 5 7600", categoria: "Procesadores", marca: "AMD", precio: 890.00, stock: 7, imagen: "assets/img/cpu-ryzen.jpg", spec: "6 nucleos, 12 hilos, 5.1 GHz AM5" },
  { id: "CPU-02", nombre: "AMD Ryzen 7 7700X", categoria: "Procesadores", marca: "AMD", precio: 1320.00, stock: 4, imagen: "assets/img/cpu-ryzen.jpg", spec: "8 nucleos, 16 hilos, 5.4 GHz AM5" },
  { id: "CPU-03", nombre: "AMD Ryzen 9 7900X", categoria: "Procesadores", marca: "AMD", precio: 1790.00, stock: 3, imagen: "assets/img/cpu-ryzen.jpg", spec: "12 nucleos, 24 hilos, 5.6 GHz AM5" },
  { id: "CPU-04", nombre: "Intel Core i5-14600K", categoria: "Procesadores", marca: "Intel", precio: 1240.00, stock: 6, imagen: "assets/img/cpu-ryzen.jpg", spec: "14 nucleos, 20 hilos, 5.3 GHz LGA1700" },

  // Memoria RAM (1 original + 3 nuevas = 4)
  { id: "RAM-01", nombre: "Vengeance 16GB DDR5 5600MHz", categoria: "Memoria RAM", marca: "Corsair", precio: 260.00, stock: 10, imagen: "assets/img/ram-ddr5.jpg", spec: "Dual Channel 2x8GB, Disipador aluminio" },
  { id: "RAM-02", nombre: "Vengeance RGB 32GB DDR5 6000MHz", categoria: "Memoria RAM", marca: "Corsair", precio: 465.00, stock: 8, imagen: "assets/img/ram-ddr5.jpg", spec: "Kit 2x16GB, Perfil EXPO/XMP, Iluminacion RGB" },
  { id: "RAM-03", nombre: "Fury Beast 16GB DDR4 3200MHz", categoria: "Memoria RAM", marca: "Kingston", precio: 165.00, stock: 14, imagen: "assets/img/ram-ddr5.jpg", spec: "2x8GB CL16, Disipador perfil bajo" },
  { id: "RAM-04", nombre: "Trident Z5 Neo 32GB DDR5 6000MHz", categoria: "Memoria RAM", marca: "G.Skill", precio: 510.00, stock: 5, imagen: "assets/img/ram-ddr5.jpg", spec: "2x16GB CL30 optimizada para Ryzen AM5" },

  // Almacenamiento SSD (1 original + 3 nuevos = 4)
  { id: "SSD-01", nombre: "SSD NVMe 1TB PCIe 4.0", categoria: "Almacenamiento SSD", marca: "Kingston NV2", precio: 285.00, stock: 15, imagen: "assets/img/ssd-nvme.jpg", spec: "M.2 2280, Lectura hasta 3500 MB/s" },
  { id: "SSD-02", nombre: "SSD 990 PRO 1TB NVMe PCIe 4.0", categoria: "Almacenamiento SSD", marca: "Samsung", precio: 450.00, stock: 7, imagen: "assets/img/ssd-nvme.jpg", spec: "Lectura hasta 7450 MB/s, Cache DRAM" },
  { id: "SSD-03", nombre: "SSD Black SN850X 2TB NVMe", categoria: "Almacenamiento SSD", marca: "WD Black", precio: 690.00, stock: 4, imagen: "assets/img/ssd-nvme.jpg", spec: "2TB alta capacidad, 7300 MB/s Gaming" },
  { id: "SSD-04", nombre: "SSD P3 Plus 500GB PCIe 4.0", categoria: "Almacenamiento SSD", marca: "Crucial", precio: 185.00, stock: 12, imagen: "assets/img/ssd-nvme.jpg", spec: "M.2 2280 economico, Lectura 4700 MB/s" },

  // Case y Fuentes (2 originales + 2 cases + 2 fuentes = 6)
  { id: "CASE-01", nombre: "Case ATX H5 Flow Vidrio Templado", categoria: "Case y Fuentes", marca: "NZXT", precio: 360.00, stock: 6, imagen: "assets/img/case-pc.jpg", spec: "Flujo de aire frontal, USB-C, Mid-Tower" },
  { id: "CASE-02", nombre: "Case Lancool 216 Mesh RGB", categoria: "Case y Fuentes", marca: "Lian Li", precio: 420.00, stock: 5, imagen: "assets/img/case-pc.jpg", spec: "2 ventiladores 160mm incluidos, soporta E-ATX" },
  { id: "CASE-03", nombre: "Case 4000D Airflow Negro", categoria: "Case y Fuentes", marca: "Corsair", precio: 395.00, stock: 7, imagen: "assets/img/case-pc.jpg", spec: "Panel frontal perforado, gestion de cables" },
  { id: "PSU-01", nombre: "Fuente 650W 80+ Bronze Modular", categoria: "Case y Fuentes", marca: "Corsair CX", precio: 275.00, stock: 8, imagen: "assets/img/psu-pc.jpg", spec: "Certificacion 80 Plus Bronze, cables mallados" },
  { id: "PSU-02", nombre: "Fuente 750W 80+ Gold Full Modular", categoria: "Case y Fuentes", marca: "MSI MAG A750GL", precio: 430.00, stock: 6, imagen: "assets/img/psu-pc.jpg", spec: "PCIe 5.0 ATX 3.0, proteccion OVP/OCP" },
  { id: "PSU-03", nombre: "Fuente 850W 80+ Gold Modular", categoria: "Case y Fuentes", marca: "Corsair RM850e", precio: 540.00, stock: 4, imagen: "assets/img/psu-pc.jpg", spec: "Silenciosa Zero RPM, cable 12VHPWR nativo" },

  // Accesorios (2 originales + 3 teclados + 4 mouse = 9)
  { id: "ACC-01", nombre: "Teclado Mecanico TKL RGB", categoria: "Accesorios", marca: "Redragon Kumara", precio: 185.00, stock: 12, imagen: "assets/img/teclado-mecanico.jpg", spec: "Switches mecanicos, iluminacion azul/RGB" },
  { id: "ACC-02", nombre: "Mouse Gamer Inalambrico G305", categoria: "Accesorios", marca: "Logitech", precio: 195.00, stock: 9, imagen: "assets/img/mouse-gamer.jpg", spec: "Sensor HERO 12000 DPI, 1ms Lightspeed" },
  { id: "ACC-03", nombre: "Teclado Mecanico Alloy Origins Core", categoria: "Accesorios", marca: "HyperX", precio: 320.00, stock: 6, imagen: "assets/img/teclado-mecanico.jpg", spec: "Cuerpo aluminio aeronautico, Switches Red" },
  { id: "ACC-04", nombre: "Teclado Mecanico G Pro TKL", categoria: "Accesorios", marca: "Logitech G", precio: 450.00, stock: 4, imagen: "assets/img/teclado-mecanico.jpg", spec: "Cable desmontable, grado torneo eSports" },
  { id: "ACC-05", nombre: "Teclado Compacto 60% Huntsman Mini", categoria: "Accesorios", marca: "Razer", precio: 390.00, stock: 5, imagen: "assets/img/teclado-mecanico.jpg", spec: "Switches opticos lineales, formato 60%" },
  { id: "ACC-06", nombre: "Mouse Gamer G502 HERO 25K", categoria: "Accesorios", marca: "Logitech G", precio: 215.00, stock: 10, imagen: "assets/img/mouse-gamer.jpg", spec: "11 botones programables, pesas ajustables" },
  { id: "ACC-07", nombre: "Mouse DeathAdder V3 Ultraligero", categoria: "Accesorios", marca: "Razer", precio: 275.00, stock: 6, imagen: "assets/img/mouse-gamer.jpg", spec: "59g ergonomico, Sensor Focus Pro 30K DPI" },
  { id: "ACC-08", nombre: "Mouse Pulsefire Haste 2 Wireless", categoria: "Accesorios", marca: "HyperX", precio: 295.00, stock: 5, imagen: "assets/img/mouse-gamer.jpg", spec: "Bluetooth / 2.4GHz, bateria hasta 100 h" },
  { id: "ACC-09", nombre: "Mouse Viper V3 HyperSpeed", categoria: "Accesorios", marca: "Razer", precio: 310.00, stock: 7, imagen: "assets/img/mouse-gamer.jpg", spec: "Forma simetrica eSports, 30000 DPI" }
];

const CUENTAS_BASE = [
  { email: "cliente@kronospc.demo", pass: "cliente123", nombre: "Cliente Kronos", rol: "cliente" },
  { email: "admin@kronospc.demo", pass: "admin123", nombre: "Benjamin (Admin)", rol: "admin" }
];

const KEYS = {
  prods: "kronospc_productos_v3",
  cart: "kronospc_carrito_v2",
  user: "kronospc_usuario_v2",
  usersExtra: "kronospc_cuentas_v2",
  orders: "kronospc_pedidos_v2",
  theme: "kronospc_theme_v1"
};

function applySavedTheme() {
  if (typeof document === "undefined") return;
  const saved = localStorage.getItem(KEYS.theme) || "light";
  document.documentElement.setAttribute("data-theme", saved);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) btn.textContent = saved === "dark" ? "Tema Claro" : "Tema Oscuro";
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme") || "light";
  const next = cur === "dark" ? "light" : "dark";
  localStorage.setItem(KEYS.theme, next);
  applySavedTheme();
}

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
  const aplicaDesc = (cupon || "").trim().toUpperCase() === "UTP10";
  const descuento = aplicaDesc ? Number((bruto * 0.10).toFixed(2)) : 0;
  const total = Number((bruto - descuento).toFixed(2));
  const subtotal = Number((total / 1.18).toFixed(2));
  const igv = Number((total - subtotal).toFixed(2));
  return { subtotal, igv, descuento, total };
}

function autenticarUsuarioDemo(email, pass, cuentasExtra = []) {
  const todas = [...CUENTAS_BASE, ...cuentasExtra];
  const user = todas.find((u) => u.email.toLowerCase() === (email || "").trim().toLowerCase() && u.pass === pass);
  if (!user) return null;
  return { email: user.email, nombre: user.nombre, rol: user.rol };
}

function crearProductoCatalogo(lista, nuevo) {
  const id = "HW-" + String(lista.length + 1).padStart(2, "0");
  const item = {
    id,
    nombre: String(nuevo.nombre).trim(),
    categoria: nuevo.categoria,
    marca: String(nuevo.marca).trim(),
    precio: Number(nuevo.precio),
    stock: Number(nuevo.stock),
    imagen: nuevo.imagen || "assets/img/case-pc.jpg",
    spec: String(nuevo.spec).trim()
  };
  return [...lista, item];
}

function getStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStore(key, val) {
  if (val === null || val === undefined) localStorage.removeItem(key);
  else localStorage.setItem(key, JSON.stringify(val));
}

function showToast(msg) {
  const box = document.getElementById("toast-container");
  if (!box) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function renderNavbarState() {
  applySavedTheme();
  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) themeBtn.onclick = toggleTheme;
  const user = getStore(KEYS.user, null);
  const cart = getStore(KEYS.cart, []);
  const authLink = document.getElementById("nav-auth-link");
  const adminLink = document.getElementById("nav-admin-link");
  const logoutBtn = document.getElementById("nav-logout-btn");
  const countEl = document.getElementById("nav-cart-count");

  if (countEl) {
    const totalQty = cart.reduce((a, c) => a + Number(c.cantidad), 0);
    countEl.textContent = String(totalQty);
  }
  if (authLink) {
    if (user) {
      authLink.textContent = user.nombre;
      authLink.href = user.rol === "admin" ? "admin.html" : "checkout.html";
    } else {
      authLink.textContent = "Iniciar sesion";
      authLink.href = "login.html";
    }
  }
  if (adminLink) {
    adminLink.classList.toggle("hidden", !(user && user.rol === "admin"));
  }
  if (logoutBtn) {
    logoutBtn.classList.toggle("hidden", !user);
    logoutBtn.onclick = () => {
      setStore(KEYS.user, null);
      window.location.href = "index.html";
    };
  }
}

if (typeof module !== "undefined") {
  module.exports = { PRODUCTOS_BASE, filtrarCatalogo, calcularTotalesCarrito, autenticarUsuarioDemo, crearProductoCatalogo };
}
