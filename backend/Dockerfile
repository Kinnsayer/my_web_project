# ──────────────────────────────────────────────────────────────
# Stage 1: Сборка Spring Boot приложения (Gradle)
# ──────────────────────────────────────────────────────────────
FROM gradle:8-jdk21-alpine AS build
WORKDIR /app

# Копируем конфигурацию зависимостей (кешируемый слой)
COPY build.gradle settings.gradle ./
RUN gradle dependencies --no-daemon --quiet

# Копируем исходники и собираем fat-jar
COPY src src
RUN gradle bootJar --no-daemon --quiet

# ──────────────────────────────────────────────────────────────
# Stage 2: Минимальный рантайм-образ
# ──────────────────────────────────────────────────────────────
FROM eclipse-temurin:21-jre-alpine AS runtime
WORKDIR /app

# Непривилегированный пользователь
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

COPY --from=build /app/build/libs/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
