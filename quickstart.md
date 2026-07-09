# Quick Start: Запуск «Энерго.Сети» на Windows

## Необходимые компоненты

Перед запуском убедитесь, что установлены:

| Компонент | Версия (мин.) | Ссылка для скачивания |
|---|---|---|
| **Docker Desktop** | 4.30+ | https://www.docker.com/products/docker-desktop/ |
| **WSL 2** | — | Входит в состав Docker Desktop (установщик предложит установить) |

> Docker Desktop для Windows включает Docker Compose (плагин `docker compose`) — дополнительно ничего ставить не нужно.

### Проверка установки

Откройте **PowerShell** и выполните:

```powershell
docker --version
# Должно вывести: Docker version 26.x.x ...

docker compose version
# Должно вывести: Docker Compose version v2.x.x ...
```

---

## Пошаговый запуск

### Шаг 1. Клонируйте / скачайте проект

Перейдите в корневую папку проекта (ту, где лежит `docker-compose.yml`):

```powershell
cd D:\web
```

### Шаг 2. Запустите все сервисы

```powershell
docker compose up --build -d
```

Флаги:
- `--build` — принудительно пересобрать образы (обязательно при первом запуске и после изменений в коде);
- `-d` — запустить в фоновом режиме (detached).

**Первая сборка** займёт 3–7 минут (скачивание базовых образов + Gradle-зависимостей + npm-пакетов). Последующие запуски — до 30 секунд.

### Шаг 3. Дождитесь готовности

Проверьте, что все три контейнера в статусе `Up` (колонка `STATUS`):

```powershell
docker compose ps
```

Ожидаемый вывод:

```
NAME               STATUS
energo-postgres    Up (healthy)
energo-backend     Up
energo-frontend    Up
```

> Контейнер `postgres` может входить в статус `healthy` до 30 секунд. Backend ждёт этого и стартует только после того, как БД готова принимать подключения.

### Шаг 4. Откройте приложение в браузере

| Сервис | URL |
|---|---|
| **Frontend (сайт)** | http://localhost:3000 |
| **Backend (API)** | http://localhost:8080 |
| **Swagger UI (документация API)** | http://localhost:8080/swagger-ui.html |

---

## Полезные команды

### Просмотр логов

```powershell
# Все сервисы одновременно
docker compose logs -f

# Конкретный сервис
docker compose logs -f backend
docker compose logs -f postgres
```

`-f` — follow (потоковый вывод, как `tail -f`). Выход: `Ctrl+C`.

### Остановка

```powershell
# Остановить, но сохранить контейнеры и данные
docker compose stop

# Запустить снова (без пересборки)
docker compose start
```

### Полная очистка (с удалением данных БД)

```powershell
# Остановить и удалить контейнеры, сеть и том с данными
docker compose down -v
```

> `-v` удаляет том `pgdata` со **всеми данными** PostgreSQL. Используйте осторожно.

### Пересборка после изменений кода

```powershell
# Backend
docker compose up --build -d backend

# Frontend
docker compose up --build -d frontend

# Всё вместе
docker compose up --build -d
```

### Подключение к БД напрямую

Если на компьютере установлен `psql` (или используется GUI-клиент вроде DBeaver/pgAdmin):

```
Host:     localhost
Port:     5432
Database: energosetidb
User:     energo
Password: energopass
```

URL для JDBC: `jdbc:postgresql://localhost:5432/energosetidb`

---

## Типовые проблемы и решения

### 1. Порт уже занят

> `Error: port '5432' is already in use`

На Windows порт 5432 часто занят локальным PostgreSQL. Два варианта:

- **Вариант А:** Остановите локальный PostgreSQL:
  ```powershell
  # Найти PID процесса
  netstat -ano | findstr :5432
  # Остановить через services.msc или
  taskkill /PID <номер> /F
  ```

- **Вариант Б:** Смените порт в `docker-compose.yml` (например, `"15432:5432"`). Тогда подключаться нужно будет на порт 15432.

### 2. Docker Desktop не запускается

- Убедитесь, что в BIOS/UEFI включена **виртуализация** (Intel VT-x / AMD-V).
- Убедитесь, что **WSL 2** установлен и активен:
  ```powershell
  wsl --status
  ```

### 3. Backend падает с ошибкой подключения к БД

Лог ошибки: `Connection refused` или `FATAL: database … does not exist`.

- Скорее всего, `postgres` ещё не готов. Подождите 10–15 секунд и перезапустите backend:
  ```powershell
  docker compose restart backend
  ```
  Или дождитесь статуса `healthy` у контейнера `energo-postgres` (`docker compose ps`).

### 4. После `docker compose down -v` не стартует

Если том удалён, при следующем `up` БД создаётся заново (пустая). Flyway автоматически применит миграции — это нормальное поведение.

---

## Структура портов

| Порт на хосте | Порт в контейнере | Сервис |
|---|---|---|
| `3000` | `80` | Frontend (Nginx) |
| `8080` | `8080` | Backend (Spring Boot) |
| `5432` | `5432` | PostgreSQL |

---

## Сетевое взаимодействие между сервисами

```
Браузер ──→ localhost:3000 ──→ frontend (Nginx)
                                    │
                         /api/* ────→ backend:8080 (Spring Boot)
                                         │
                                         └──→ postgres:5432
```

Frontend проксирует запросы к `/api/*` на backend **внутри Docker-сети** по имени сервиса `backend`. В браузере никаких дополнительных настроек не требуется — весь трафик идёт через порт 3000.
