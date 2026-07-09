# ──────────────────────────────────────────────────────────────
# Stage 1: Сборка React-приложения
# ──────────────────────────────────────────────────────────────
FROM node:20-alpine AS build
WORKDIR /app

# Устанавливаем зависимости (слой кешируется)
COPY package.json ./
RUN npm install --silent

# Копируем исходники и собираем production-бандл
COPY . .
RUN npm run build

# ──────────────────────────────────────────────────────────────
# Stage 2: Раздача статики через Nginx
# ──────────────────────────────────────────────────────────────
FROM nginx:stable-alpine
WORKDIR /usr/share/nginx/html

# Удаляем дефолтную страницу Nginx
RUN rm -rf ./*

# Копируем собранное приложение
COPY --from=build /app/build .

# Копируем конфиг Nginx с поддержкой SPA-роутинга
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
