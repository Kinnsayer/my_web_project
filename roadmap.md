# Roadmap: Веб-ресурс «Энерго.Сети»

## 1. Технологический стек

### Backend

| Компонент | Технология | Версия | Назначение |
|---|---|---|---|
| Язык | Java | 21 LTS | Основной язык разработки |
| Фреймворк | Spring Boot | 3.3.x | Каркас приложения (web, data, security) |
| Сборщик | Gradle | 8.x (wrapper) | Система сборки |
| ORM | Hibernate / Spring Data JPA | 6.x | Работа с БД через объектную модель |
| СУБД | PostgreSQL | 16 | Основное хранилище данных |
| Миграции | Flyway | 10.x | Версионирование схемы БД |
| Безопасность | Spring Security | 6.x | Аутентификация, авторизация, JWT |
| Документация API | SpringDoc OpenAPI | 2.5.x | Swagger UI |
| Утилиты | Lombok, MapStruct | — | Генерация boilerplate-кода, маппинг DTO |
| Контейнеризация | Docker | — | Упаковка и деплой |

### Frontend

| Компонент | Технология | Версия | Назначение |
|---|---|---|---|
| Язык | TypeScript | 5.x | Типизированная надстройка над JavaScript |
| Фреймворк | React | 18.x | Построение SPA-интерфейса |
| Сборщик | Vite | 5.x | Быстрая сборка и dev-сервер |
| Роутинг | React Router | 6.x | Клиентская маршрутизация |
| HTTP-клиент | Axios | 1.x | Взаимодействие с backend API |
| Стейт-менеджмент | Zustand | 4.x | Лёгкое управление состоянием |
| Графики | Recharts | 2.x | Визуализация графиков потребления и прогнозов |
| Стилизация | CSS Modules + vanilla CSS | — | Изолированные стили компонентов |
| Контейнеризация | Docker (Nginx) | — | Раздача статики + проксирование API |

### Инфраструктура

| Компонент | Технология |
|---|---|
| Оркестрация | Docker Compose |
| Обратный прокси | Nginx (внутри контейнера frontend) |
| Хранение данных | Docker volume (`pgdata`) |

---

## 2. Структура проекта

```
D:\web\
├── docker-compose.yml          # Оркестрация всех сервисов
├── core-idea.md                # Концептуальное описание проекта
├── quickstart.md               # Инструкция по быстрому запуску
├── roadmap.md                  # Данный файл
│
├── backend/                    # ── Java Spring Boot ──
│   ├── Dockerfile
│   ├── build.gradle            # Зависимости и плагины
│   ├── settings.gradle         # Имя проекта
│   ├── gradlew / gradlew.bat   # Gradle Wrapper
│   ├── gradle/wrapper/         # Jar и properties wrapper'а
│   └── src/
│       ├── main/
│       │   ├── java/com/energoseti/
│       │   │   ├── EnergosetiApplication.java
│       │   │   ├── config/          # Security, CORS, Swagger
│       │   │   ├── controller/      # REST-контроллеры
│       │   │   ├── dto/             # Data Transfer Objects
│       │   │   ├── entity/          # JPA-сущности
│       │   │   ├── repository/      # Spring Data репозитории
│       │   │   ├── service/         # Бизнес-логика
│       │   │   └── exception/       # Глобальный обработчик ошибок
│       │   └── resources/
│       │       ├── application.yml  # Конфигурация приложения
│       │       └── db/migration/    # Flyway-миграции
│       └── test/                    # Модульные и интеграционные тесты
│
└── frontend/                   # ── React + TypeScript ──
    ├── Dockerfile
    ├── nginx.conf               # Конфигурация Nginx (SPA, прокси)
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── main.tsx             # Точка входа
        ├── App.tsx              # Корневой компонент + роутинг
        ├── api/                 # Axios-инстанс и API-методы
        ├── components/          # Переиспользуемые UI-компоненты
        ├── pages/               # Страницы приложения
        ├── store/               # Zustand-стейты
        ├── styles/              # Глобальные стили и переменные
        └── types/               # TypeScript-типы (DTO бэкенда)
```

---

## 3. Фазы разработки

### Фаза 0: Инициализация (Current)

**Цель:** каркас проекта готов к наполнению функционалом.

- [x] `core-idea.md` — концептуальное описание
- [x] `docker-compose.yml` — оркестрация сервисов
- [x] `Dockerfile` backend (Java 21, Gradle, multi-stage)
- [x] `Dockerfile` frontend (Node 20, Nginx, multi-stage)
- [x] `build.gradle` / `settings.gradle` — каркас Spring Boot
- [x] `nginx.conf` — раздача статики + прокси `/api/*`
- [x] `quickstart.md` — инструкция по запуску
- [x] `roadmap.md` — данный файл
- [x] Инициализация Spring Boot-приложения (`EnergosetiApplication.java`, `application.yml`)
- [x] Инициализация React-приложения (`package.json`, `vite.config.ts`, `main.tsx`)
- [x] Настройка CORS на backend
- [x] Проверка сквозного запуска (`docker compose up`)

---

### Фаза 1: Ядро — Пользователи и аутентификация

**Цель:** регистрация, вход, JWT-сессии, страницы ЛК доступны только авторизованным.

#### Backend
- [x] Сущность `User` (id, email, phone, password_hash, full_name, address, created_at)
- [x] Flyway-миграция V2: таблица `users`
- [x] `AuthController`: эндпоинты `POST /api/auth/register`, `POST /api/auth/login`
- [x] Spring Security: JWT-фильтр, конфигурация доступа
- [x] `UserController`: `GET /api/users/me`, `PUT /api/users/me`
- [x] Глобальный обработчик ошибок (`@ControllerAdvice`)
- [x] Swagger-документация всех эндпоинтов

#### Frontend
- [x] Страница **«Вход / Регистрация»** (формы с валидацией)
- [x] Хранение JWT-токена (localStorage)
- [x] Zustand-стейт `authStore` (isAuthenticated, user, login, logout)
- [x] Axios-интерцептор: автоматическая подстановка токена в заголовок `Authorization`
- [x] Защищённый роутинг: редирект на `/login` для неавторизованных
- [x] Базовый layout с Header (логотип + меню из 4 пунктов)

---

### Фаза 2: Продуктовый каталог — Тарифные корзины

**Цель:** страницы «Главная» и «Тарифы» с данными, загружаемыми из БД.

#### Backend
- [x] Сущность `TariffBasket` (id, name, slug, description, price_per_kwh, monthly_fee, features JSONB)
- [x] Flyway-миграция V3: таблица `tariff_baskets` + seed-данные (3 корзины)
- [x] `TariffController`: `GET /api/tariffs` (список), `GET /api/tariffs/{slug}` (детали)
- [x] Эндпоинт калькулятора: `POST /api/tariffs/calculate` (принимает потребление и желаемый платёж, возвращает рекомендацию)

#### Frontend
- [x] **Hero-блок** главной страницы (заголовок, подзаголовок, кнопка «Подобрать тариф»)
- [x] **Калькулятор** на главной: два поля ввода + реактивный вывод рекомендации (debounce 400ms)
- [x] **Карточки корзин** на главной: горизонтальный ряд из трёх карточек с данными из API
- [x] **Страница «Тарифы»:** большая сравнительная таблица (6 критериев × 3 корзины)
- [x] **Tooltip-компонент:** всплывающие подсказки при наведении на ячейки таблицы
- [x] Кнопка «Активировать» → форма регистрации с предзаполненным тарифом

---

### Фаза 3: Личный кабинет — Дашборд

**Цель:** панель управления клиента с виджетами.

#### Backend
- [x] Сущность `UserTariff` (id, user_id, tariff_id, activated_at, deactivated_at, is_active)
- [x] Flyway-миграция V4: таблица `user_tariffs`
- [x] `DashboardController`: `GET /api/dashboard` (агрегированные данные: текущий тариф, прогноз счёта, статистика потребления)
- [x] Сущность `MeterReading` (id, user_id, value, submitted_at)
- [x] Flyway-миграция V5: таблица `meter_readings`
- [x] `MeterController`: `GET /api/meters` (история), `POST /api/meters` (передача показаний)
- [x] Сущность `ConsumptionRecord` (id, user_id, hour, kwh, price_zone)
- [x] Flyway-миграция V6: таблица `consumption_records`
- [x] `ConsumptionController`: `GET /api/consumption?period=week` (почасовые данные для графика)

#### Frontend
- [x] **Layout ЛК:** боковая панель (sidebar) слева + основная область справа
- [x] **Дашборд ЛК:**
  - Виджет «Моя корзина» (иконка, название, кнопка «Сменить тариф»)
  - Виджет «Прогноз счёта» (крупная цифра + мини-график за 7 дней)
  - Виджет «График нагрузки» (график + текстовая рекомендация по экономии)
- [x] **Раздел «Потребление»:** детальный график с выбором периода (день/неделя/месяц); боковой виджет «Прогноз счёта» всегда visible
- [x] **Раздел «Платежи и показания»:** форма ввода показаний + история передач
- [x] **Раздел «История платежей»:** таблица с фильтрами по датам, раскрывающиеся строки с расшифровкой, кнопка «Скачать PDF»
- [x] **Раздел «Настройки профиля»:** форма редактирования данных

---

### Фаза 4: База знаний и Контакты

**Цель:** справочный раздел и страница поддержки.

#### Backend
- [x] Сущность `KnowledgeArticle` (id, category, title, slug, content, order_index, is_faq)
- [x] Flyway-миграция V7: таблица `knowledge_articles` + seed-данные (20 FAQ + 9 статей)
- [x] `KnowledgeController`: `GET /api/knowledge` (сводка), `GET /api/knowledge/search?q=...`, `GET /api/knowledge/{slug}`
- [x] `ContactController`: `POST /api/contacts/feedback` (отправка email)

#### Frontend
- [x] **Страница «База знаний»:**
  - Поисковая строка с мгновенным поиском (debounce 300ms)
  - Три блока-категории с иконками
  - Сетка статей (2 колонки)
  - FAQ-аккордеон (топ-20 вопросов с раскрывающимися ответами)
- [x] **Страница статьи** (`/knowledge/:slug`): контент + навигация «Назад»
- [x] **Страница «Контакты»:**
  - Крупный номер телефона + кнопка «Позвонить» (`tel:`)
  - Время работы горячей линии
  - Карта офисов (Яндекс.Карты iframe)
  - Форма обратной связи (тема + email + сообщение) с валидацией

---

### Фаза 5: Полировка и production-ready

**Цель:** финальная доводка, безопасность, производительность.

- [x] Валидация всех форм (как на frontend, так и на backend — двойная защита)
- [x] Обработка ошибок: человеко-читаемые сообщения, fallback UI
- [x] Состояния загрузки: Spinner
- [x] Состояние «пустых данных»: EmptyState компонент
- [x] Настройка CORS только для `localhost:*` (не `*`)
- [x] Rate-limiting на чувствительные эндпоинты (`/api/auth/login`, `/api/contacts/feedback`)
- [x] Логирование (logback-spring.xml)
- [x] Health-check эндпоинт: `GET /api/health`
- [x] `nginx.conf`: security headers (X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy)
- [x] Интеграционные тесты (4 теста: health, tariffs, auth, knowledge)
- [x] Документация API в Swagger — доступна по `/swagger-ui.html`

---

## 4. Схема базы данных (ключевые сущности)

```mermaid
erDiagram
    users ||--o{ user_tariffs : has
    users ||--o{ meter_readings : submits
    users ||--o{ consumption_records : generates
    users ||--o{ payments : makes
    tariff_baskets ||--o{ user_tariffs : groups

    users {
        bigint id PK
        string email UK
        string phone
        string password_hash
        string full_name
        string address
        timestamp created_at
    }

    tariff_baskets {
        bigint id PK
        string name
        string slug UK
        string description
        decimal price_per_kwh
        decimal monthly_fee
        jsonb features
        boolean is_active
    }

    user_tariffs {
        bigint id PK
        bigint user_id FK
        bigint tariff_id FK
        timestamp activated_at
        timestamp deactivated_at
        boolean is_active
    }

    meter_readings {
        bigint id PK
        bigint user_id FK
        decimal value
        timestamp submitted_at
    }

    consumption_records {
        bigint id PK
        bigint user_id FK
        timestamp hour
        decimal kwh
        string price_zone
    }

    payments {
        bigint id PK
        bigint user_id FK
        decimal amount
        string status
        timestamp paid_at
    }

    knowledge_articles {
        bigint id PK
        string category
        string title
        string slug UK
        text content
        int order_index
        boolean is_faq
    }
```

---

## 5. API-контракт (ключевые эндпоинты)

| Метод | Путь | Назначение | Фаза |
|---|---|---|---|
| `POST` | `/api/auth/register` | Регистрация | 1 |
| `POST` | `/api/auth/login` | Вход (возвращает JWT) | 1 |
| `GET`  | `/api/users/me` | Профиль текущего пользователя | 1 |
| `PUT`  | `/api/users/me` | Обновление профиля | 1 |
| `GET`  | `/api/tariffs` | Список тарифных корзин | 2 |
| `GET`  | `/api/tariffs/{slug}` | Детали корзины | 2 |
| `POST` | `/api/tariffs/calculate` | Калькулятор (рекомендация) | 2 |
| `GET`  | `/api/dashboard` | Данные для дашборда ЛК | 3 |
| `GET`  | `/api/meters` | История показаний | 3 |
| `POST` | `/api/meters` | Передать показания | 3 |
| `GET`  | `/api/consumption` | Данные потребления (график) | 3 |
| `GET`  | `/api/payments` | История платежей | 3 |
| `GET`  | `/api/knowledge` | Статьи базы знаний | 4 |
| `GET`  | `/api/knowledge/search` | Поиск по базе знаний | 4 |
| `POST` | `/api/contacts/feedback` | Форма обратной связи | 4 |
| `GET`  | `/api/health` | Health-check | 5 |

---

## 6. Порядок реализации

Рекомендуется строго следовать нумерации фаз (0 → 1 → 2 → 3 → 4 → 5), так как каждая последующая фаза зависит от предыдущей:

- **Фаза 1** даёт фундамент (пользователи, сессии) — без неё невозможен ЛК.
- **Фаза 2** даёт витрину (тарифы, калькулятор) — можно показывать даже неавторизованным.
- **Фаза 3** использует пользователей (Фаза 1) и тарифы (Фаза 2) для построения ЛК.
- **Фаза 4** — независимый контентный раздел; можно параллелить с Фазой 3.
- **Фаза 5** — финализация, возможна только после реализации всего функционала.

Внутри каждой фазы сначала реализуется backend (сущность → миграция → контроллер), затем frontend (страница → компоненты → интеграция с API).
