# Etapa 1: Build / Archivos
FROM alpine:latest AS builder
WORKDIR /app
COPY . .

# Etapa 2: Servidor Web Nginx
FROM nginx:alpine
COPY --from=builder /app /usr/share/nginx/html