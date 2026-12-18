-- Migration 002: Persistent MySQL-backed admin sessions (hashed tokens only)

CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash CHAR(64)    PRIMARY KEY,
  expires_at DATETIME    NOT NULL,
  created_at DATETIME    NOT NULL DEFAULT (UTC_TIMESTAMP()),
  INDEX idx_admin_sessions_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
