# Етап 1: побудова
FROM node:20 AS builder

WORKDIR /app

# Копіюємо package.json і встановлюємо залежності
COPY package*.json ./
RUN npm install

# Копіюємо вихідний код
COPY . .

# Компілюємо TypeScript → JavaScript
RUN npm run build
# COPY ./src/keys ./dist/keys

# Етап 2: запуск (production)
FROM node:20-alpine

WORKDIR /app

# Копіюємо тільки необхідне з builder-етапу
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# Запускаємо
CMD ["node", "dist/server.js"]
