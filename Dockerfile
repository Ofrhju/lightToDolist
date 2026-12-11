
# Используем официальный образ Nginx
FROM nginx:stable-alpine

# Копируем HTML-файл в директорию веб-сервера
COPY index.html /usr/share/nginx/html/

# Копируем стили
COPY css/ /usr/share/nginx/html/css/

# Копируем JavaScript
COPY js/ /usr/share/nginx/html/js/

# Открываем порт веб-сервера внутри контейнера
EXPOSE 80