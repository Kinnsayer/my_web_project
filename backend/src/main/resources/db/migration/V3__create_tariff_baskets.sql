-- V3__create_tariff_baskets.sql
CREATE TABLE tariff_baskets (
    id            BIGSERIAL      PRIMARY KEY,
    name          VARCHAR(100)   NOT NULL,
    slug          VARCHAR(50)    NOT NULL UNIQUE,
    description   TEXT           NOT NULL,
    price_per_kwh NUMERIC(10,4)  NOT NULL,
    monthly_fee   NUMERIC(10,2)  NOT NULL,
    features      JSONB,
    is_active     BOOLEAN        NOT NULL DEFAULT true
);

-- Seed: три тарифные корзины
INSERT INTO tariff_baskets (name, slug, description, price_per_kwh, monthly_fee, features) VALUES
(
    'Спокойствие',
    'spokoystvie',
    'Фиксированный платёж с верхней границей — ваш счёт никогда не превысит оговорённую сумму, даже если биржевые цены резко вырастут.',
    5.20,
    300.00,
    '{"protection": "Верхняя граница платежа — 3100 ₽/мес при потреблении до 500 кВт⋅ч", "exchange": "Не привязан к бирже", "eco": "Стандартный энергомикс", "change": "Смена тарифа раз в полгода"}'
),
(
    'Экономист',
    'ekonomist',
    'Цена максимально приближена к биржевой — вы можете экономить, смещая нагрузку на ночные часы, когда стоимость энергии минимальна.',
    4.10,
    150.00,
    '{"protection": "Без защиты — цена зависит от биржи", "exchange": "Привязан к бирже (почасовая цена)", "eco": "Стандартный энергомикс", "change": "Смена тарифа раз в месяц"}'
),
(
    'Зелёный',
    'zeleniy',
    'Электроэнергия только из возобновляемых источников — ваш вклад в экологию. К счёту добавляется небольшой «зелёный» сбор.',
    6.00,
    200.00,
    '{"protection": "Частичная защита — верхняя граница по базовой ставке", "exchange": "Частичная привязка к бирже", "eco": "100% ВИЭ (ветер + солнце)", "change": "Смена тарифа раз в квартал"}'
);
