# Imagen ligera para servir la tienda web en contenedor (Guia 3)
FROM nginx:1.27-alpine

# Copiar archivos estaticos de la tienda al servidor web
COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY app.js /usr/share/nginx/html/app.js
COPY data /usr/share/nginx/html/data

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
