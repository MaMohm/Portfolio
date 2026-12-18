-- Migration 003: Portfolio CMS tables (projects, skills, certificates, media_uploads)

CREATE TABLE IF NOT EXISTS projects (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug          VARCHAR(80)  NOT NULL,
  title_fr      VARCHAR(160) NOT NULL,
  title_en      VARCHAR(160) NOT NULL,
  title_ar      VARCHAR(160) NOT NULL,
  summary_fr    TEXT         NOT NULL,
  summary_en    TEXT         NOT NULL,
  summary_ar    TEXT         NOT NULL,
  category      ENUM('fullstack','infrastructure','ecommerce','design') NOT NULL DEFAULT 'fullstack',
  status        ENUM('live','active-dev','demo') NOT NULL DEFAULT 'live',
  period        VARCHAR(40)  NOT NULL DEFAULT '',
  stack_json    JSON         NOT NULL,
  image_url     VARCHAR(300) NOT NULL DEFAULT '',
  live_url      VARCHAR(300) NOT NULL DEFAULT '',
  github_url    VARCHAR(300) NOT NULL DEFAULT '',
  featured      TINYINT(1)   NOT NULL DEFAULT 0,
  published     TINYINT(1)   NOT NULL DEFAULT 1,
  display_order INT          NOT NULL DEFAULT 10,
  created_at    DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  updated_at    DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()) ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_projects_slug (slug),
  INDEX idx_projects_pub_order (published, display_order, id),
  INDEX idx_projects_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS skills (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(80)  NOT NULL,
  category      ENUM('frontend','backend','devops','design','methodologies') NOT NULL DEFAULT 'frontend',
  proficiency   TINYINT UNSIGNED NOT NULL DEFAULT 80,
  display_order INT          NOT NULL DEFAULT 10,
  published     TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  updated_at    DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()) ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_skills_name_cat (name, category),
  INDEX idx_skills_pub_cat_order (published, category, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS certificates (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title         VARCHAR(180) NOT NULL,
  issuer        VARCHAR(120) NOT NULL,
  category      ENUM('web','cloud','design','maintenance') NOT NULL DEFAULT 'web',
  date_obtained DATE         NOT NULL,
  skills_json   JSON         NOT NULL,
  image_url     VARCHAR(300) NOT NULL DEFAULT '',
  published     TINYINT(1)   NOT NULL DEFAULT 1,
  display_order INT          NOT NULL DEFAULT 10,
  created_at    DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  updated_at    DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()) ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_certs_pub_order (published, display_order, date_obtained DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS media_uploads (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  filename      VARCHAR(64)  NOT NULL,
  original_name VARCHAR(200) NOT NULL,
  mime_type     VARCHAR(40)  NOT NULL,
  size_bytes    INT UNSIGNED NOT NULL,
  created_at    DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  UNIQUE KEY uq_media_filename (filename),
  INDEX idx_media_created (created_at DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
