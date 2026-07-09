-- V4__create_user_tariffs.sql
CREATE TABLE user_tariffs (
    id             BIGSERIAL    PRIMARY KEY,
    user_id        BIGINT       NOT NULL REFERENCES users(id),
    tariff_id      BIGINT       NOT NULL REFERENCES tariff_baskets(id),
    activated_at   TIMESTAMPTZ  NOT NULL DEFAULT now(),
    deactivated_at TIMESTAMPTZ,
    is_active      BOOLEAN      NOT NULL DEFAULT true
);

CREATE INDEX idx_user_tariffs_user ON user_tariffs (user_id, is_active);
