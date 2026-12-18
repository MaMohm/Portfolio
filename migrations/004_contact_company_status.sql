-- Migration 004: Add optional company and triage status to contact_messages (idempotent)

SET @has_company := (
  SELECT COUNT(*) FROM information_schema.columns
  WHERE table_schema = DATABASE() AND table_name = 'contact_messages' AND column_name = 'company'
);
SET @sql_company := IF(@has_company = 0,
  'ALTER TABLE contact_messages ADD COLUMN company VARCHAR(120) NOT NULL DEFAULT '''' AFTER email',
  'SELECT 1');
PREPARE stmt FROM @sql_company;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

SET @has_status := (
  SELECT COUNT(*) FROM information_schema.columns
  WHERE table_schema = DATABASE() AND table_name = 'contact_messages' AND column_name = 'status'
);
SET @sql_status := IF(@has_status = 0,
  'ALTER TABLE contact_messages ADD COLUMN status ENUM(''unread'',''read'',''archived'') NOT NULL DEFAULT ''unread'' AFTER message, ADD INDEX idx_contact_status_created (status, created_at DESC)',
  'SELECT 1');
PREPARE stmt FROM @sql_status;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;
