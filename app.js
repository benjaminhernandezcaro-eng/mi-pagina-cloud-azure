function filtrarProyectos(items, categoria) {
  items.forEach((item) => {
    const cat = item.getAttribute("data-category");
    if (categoria === "todos" || cat === categoria) {
      item.classList.remove("hidden");
    } else {
      item.classList.add("hidden");
    }
  });
}

if (typeof document !== "undefined") {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".project-item");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filtrarProyectos(items, btn.getAttribute("data-filter"));
    });
  });

  const checkBtn = document.getElementById("check-btn");
  const statusMsg = document.getElementById("status-msg");
  if (checkBtn && statusMsg) {
    checkBtn.addEventListener("click", () => {
      const fecha = new Date().toLocaleString("es-PE");
      statusMsg.textContent = `Sitio operativo en la nube (${fecha})`;
    });
  }
}

if (typeof module !== "undefined") {
  module.exports = { filtrarProyectos };
}
