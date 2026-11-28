# Guía Rápida: VS Code + GitHub + Azure Static Web Apps (Plan Free)

## Parte 1: Trabajar el proyecto en Visual Studio Code
1. Abre **Visual Studio Code**.
2. Ve a **File → Open Folder** y selecciona esta carpeta:
   `C:\Users\Usuario\.gemini\antigravity\scratch\mi-pagina-cloud-azure`
3. Haz un cambio sencillo en `index.html` (por ejemplo, cambia un texto o agrega una línea) y guarda con `Ctrl + S`.
4. En la barra izquierda, haz clic en el ícono de **Source Control** (Control de código fuente, o `Ctrl + Shift + G`).
5. Verás el archivo modificado en **Changes**:
   - Haz clic en **`+`** (Stage Changes) para pasarlo a preparados (`git add`).
   - Escribe un mensaje corto arriba (ej. `docs: actualizar portafolio desde VS Code`).
   - Haz clic en **Commit** y luego en **Sync Changes** (o **Push**).
6. Toma captura de VS Code mostrando el commit y luego entra en tu navegador a la pestaña **Actions** de GitHub (`https://github.com/benjaminhernandezcaro-eng/mi-pagina-cloud-azure/actions`) para comprobar que el workflow **CI Node.js y Validacion** se puso en verde.

---

## Parte 2: Subirlo a Microsoft Azure (Static Web Apps — Plan Free)
Cuando logres entrar al portal de Azure (`https://portal.azure.com`):
1. Haz clic en **Crear un recurso** (Create a resource).
2. Busca **Static Web Apps** (Aplicación web estática) y haz clic en **Crear**.
3. En la pestaña **Básicos**, llena exactamente así:
   - **Suscripción:** tu suscripción (Azure for Students o Cuenta Gratuita).
   - **Grupo de recursos:** haz clic en *Crear nuevo* y pon `rg-portafolio-utp`.
   - **Nombre:** `portafolio-benjamin-utp` (o cualquier nombre disponible).
   - **Tipo de plan:** **Free** (Gratis).
   - **Origen de implementación:** selecciona **GitHub**.
4. Haz clic en **Iniciar sesión con GitHub** y autoriza a Azure.
5. Selecciona:
   - **Organización:** `benjaminhernandezcaro-eng`
   - **Repositorio:** `mi-pagina-cloud-azure`
   - **Rama:** `main`
6. En **Detalles de compilación (Build Details)**:
   - **Valores preestablecidos:** `Custom` (Personalizado)
   - **Ubicación de la aplicación:** `/`
   - **Ubicación de la API:** *(déjalo vacío)*
   - **Ubicación de salida:** *(déjalo vacío)*
7. Haz clic en **Revisar y crear** → **Crear**.
8. Azure creará automáticamente un archivo `.github/workflows/azure-static-web-apps-....yml` en tu repositorio y en 1–2 minutos te dará una URL pública `https://....azurestaticapps.net`.

---

## Parte 3: Qué hacer si Azure sigue rechazando tu correo institucional
1. Abre Edge/Chrome en **modo Incógnito / InPrivate** y entra a `https://azure.microsoft.com/free/students/` solo con tu correo `@utp.edu.pe` (país **Perú**).
2. Si vuelve a decir que no es elegible, usa la vía oficial del **GitHub Student Developer Pack**:
   - Entra a `https://education.github.com/pack` con tu cuenta `benjaminhernandezcaro-eng`.
   - Verifica tu correo institucional + foto de tu carnet/constancia de matrícula UTP.
   - Cuando GitHub te lo apruebe, vuelve a Azure for Students y verifica con **GitHub**.
3. **Respaldo inmediato ya activo:** este repositorio ya tiene publicado el sitio en vivo en **GitHub Pages** y ejecutándose con **GitHub Actions**; si Azure no te habilita antes de tu exposición, muestra al profesor las capturas del mensaje de error de Azure junto con tu proyecto funcionando en GitHub Actions y GitHub Pages.
