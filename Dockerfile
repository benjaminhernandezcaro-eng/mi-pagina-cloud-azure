# Imagen ligera para servir KRONOS PC en contenedor (Guia 3)
FROM nginx:1.27-alpine

COPY index.html login.html checkout.html admin.html /usr/share/nginx/html/
COPY styles.css store-core.js app.js /usr/share/nginx/html/
COPY data /usr/share/nginx/html/data
COPY assets /usr/share/nginx/html/assets

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
