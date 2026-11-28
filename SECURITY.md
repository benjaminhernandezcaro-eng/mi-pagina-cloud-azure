# Politica de Seguridad - AndesTech Store

- No publicar tokens de Azure (`AZURE_STATIC_WEB_APPS_API_TOKEN`) ni credenciales en archivos del repositorio.
- Usar exclusivamente `Settings -> Secrets and variables -> Actions` en GitHub.
- Los workflows mantienen `permissions: contents: read` como principio de minimo privilegio.
