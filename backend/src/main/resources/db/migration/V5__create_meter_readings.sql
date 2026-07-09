-- V5__create_meter_readings.sql
CREATE TABLE meter_readings (
    id           BIGSERIAL      PRIMARY KEY,
    user_id      BIGINT         NOT NULL REFERENCES users(id),
    value        NUMERIC(12,2)  NOT NULL,
    submitted_at TIMESTAMPTZ    NOT NULL DEFAULT now()
);

CREATE INDEX idx_meter_readings_user ON meter_readings (user_id, submitted_at DESC);
