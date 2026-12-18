-- Migration 001: Initial schema (MySQL 9.7 LTS)
-- Contact messages (GDPR 12-month retention) + booking slots/reservations foundation

CREATE TABLE IF NOT EXISTS contact_messages (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(254)  NOT NULL,
  message    TEXT          NOT NULL,
  created_at DATETIME      NOT NULL DEFAULT (UTC_TIMESTAMP()),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS slots (
  id        BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  starts_at DATETIME NOT NULL,
  ends_at   DATETIME NOT NULL,
  UNIQUE KEY uq_start (starts_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS bookings (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slot_id     BIGINT UNSIGNED NOT NULL,
  email       VARCHAR(254)    NOT NULL,
  status      ENUM('pending','confirmed','cancelled','expired') NOT NULL DEFAULT 'pending',
  expires_at  DATETIME        NULL,
  active_slot BIGINT UNSIGNED GENERATED ALWAYS AS
              (IF(status IN ('pending','confirmed'), slot_id, NULL)) VIRTUAL,
  created_at  DATETIME        NOT NULL DEFAULT (UTC_TIMESTAMP()),
  UNIQUE KEY  uq_active_slot (active_slot),
  FOREIGN KEY (slot_id) REFERENCES slots (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
