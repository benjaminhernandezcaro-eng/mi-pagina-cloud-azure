const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const rootDir = path.resolve(__dirname, "..");

test("existen los archivos esenciales del sitio web", () => {
  for (const file of ["index.html", "styles.css", "app.js", "README.md"]) {
    assert.equal(fs.existsSync(path.join(rootDir, file)), true, `Falta ${file}`);
  }
});

test("index.html contiene titulo y enlace a styles.css y app.js", () => {
  const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
  assert.match(html, /<title>.*Portafolio.*<\/title>/i);
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /src="app\.js"/);
});

test("no existen credenciales o secretos expuestos en archivos web", () => {
  for (const file of ["index.html", "styles.css", "app.js"]) {
    const content = fs.readFileSync(path.join(rootDir, file), "utf8");
    assert.equal(/API_TOKEN\s*=|password\s*=|ghp_/i.test(content), false);
  }
});
