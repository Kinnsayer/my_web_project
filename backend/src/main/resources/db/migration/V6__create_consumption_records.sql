-- V6__create_consumption_records.sql
CREATE TABLE consumption_records (
    id         BIGSERIAL      PRIMARY KEY,
    user_id    BIGINT         NOT NULL REFERENCES users(id),
    hour       TIMESTAMP      NOT NULL,
    kwh        NUMERIC(10,4)  NOT NULL,
    price_zone VARCHAR(20)
);

CREATE INDEX idx_consumption_user_hour ON consumption_records (user_id, hour DESC);
