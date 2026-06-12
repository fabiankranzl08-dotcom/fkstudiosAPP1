-- =============================================================
-- VideoPro Portal – MySQL Schema
-- Version: 1.0
-- Charset: utf8mb4
-- =============================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ── Database ──────────────────────────────────────────────────
CREATE DATABASE IF NOT EXISTS videopro
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE videopro;

-- ── users ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id             INT UNSIGNED     NOT NULL AUTO_INCREMENT,
  first_name     VARCHAR(100)     NOT NULL,
  last_name      VARCHAR(100)     NOT NULL,
  email          VARCHAR(255)     NOT NULL UNIQUE,
  password_hash  VARCHAR(255)     NOT NULL,
  role           ENUM('admin','customer') NOT NULL DEFAULT 'customer',
  is_active      TINYINT(1)       NOT NULL DEFAULT 1,
  avatar_url     VARCHAR(500)     DEFAULT NULL,
  phone          VARCHAR(50)      DEFAULT NULL,
  company        VARCHAR(200)     DEFAULT NULL,
  -- Password reset
  reset_token        VARCHAR(255) DEFAULT NULL,
  reset_token_expiry DATETIME     DEFAULT NULL,
  -- Timestamps
  last_login     DATETIME         DEFAULT NULL,
  created_at     DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME         NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_email (email),
  INDEX idx_role  (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── projects ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS projects (
  id                INT UNSIGNED   NOT NULL AUTO_INCREMENT,
  user_id           INT UNSIGNED   NOT NULL,
  name              VARCHAR(200)   NOT NULL,
  type              ENUM(
    'imagefilm','recruiting','social_media','event','documentary','other'
  ) NOT NULL DEFAULT 'imagefilm',
  description       TEXT           DEFAULT NULL,
  status            ENUM(
    'inquiry','planning','concept','pre_production','production',
    'rough_cut','revision','color_grading','sound_design',
    'final_approval','completed'
  ) NOT NULL DEFAULT 'inquiry',
  progress_percent  TINYINT UNSIGNED NOT NULL DEFAULT 0 CHECK (progress_percent <= 100),
  price             DECIMAL(10,2)  DEFAULT NULL,
  contact_person    VARCHAR(200)   DEFAULT NULL,
  admin_notes       TEXT           DEFAULT NULL,
  customer_notes    TEXT           DEFAULT NULL,
  order_date        DATE           DEFAULT NULL,
  shoot_date        DATE           DEFAULT NULL,
  delivery_date     DATE           DEFAULT NULL,
  created_at        DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at        DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_id (user_id),
  INDEX idx_status  (status),
  CONSTRAINT fk_projects_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── project_milestones ────────────────────────────────────────
-- Tracks when each milestone was reached for a project
CREATE TABLE IF NOT EXISTS project_milestones (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  project_id   INT UNSIGNED NOT NULL,
  milestone    ENUM(
    'inquiry','planning','concept','pre_production','production',
    'rough_cut','revision','color_grading','sound_design',
    'final_approval','completed'
  ) NOT NULL,
  reached_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  note         TEXT DEFAULT NULL,
  set_by       INT UNSIGNED DEFAULT NULL,   -- admin user id
  PRIMARY KEY (id),
  UNIQUE KEY uq_project_milestone (project_id, milestone),
  INDEX idx_project_id (project_id),
  CONSTRAINT fk_milestone_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
  CONSTRAINT fk_milestone_admin   FOREIGN KEY (set_by)     REFERENCES users(id)    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── notification_settings ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS notification_settings (
  id                  INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id             INT UNSIGNED NOT NULL UNIQUE,
  preference          ENUM('off','push','email','push_email') NOT NULL DEFAULT 'push_email',
  push_subscription   JSON DEFAULT NULL,   -- Web Push subscription object
  email_verified      TINYINT(1)   NOT NULL DEFAULT 0,
  created_at          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at          DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_notif_settings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── notifications ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id     INT UNSIGNED NOT NULL,
  project_id  INT UNSIGNED DEFAULT NULL,
  title       VARCHAR(200) NOT NULL,
  message     TEXT         NOT NULL,
  type        ENUM('info','success','warning','error') NOT NULL DEFAULT 'info',
  is_read     TINYINT(1)   NOT NULL DEFAULT 0,
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_user_unread (user_id, is_read),
  INDEX idx_user_id     (user_id),
  CONSTRAINT fk_notif_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE CASCADE,
  CONSTRAINT fk_notif_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── activity_log ──────────────────────────────────────────────
-- Audit trail for project changes
CREATE TABLE IF NOT EXISTS activity_log (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  project_id  INT UNSIGNED DEFAULT NULL,
  user_id     INT UNSIGNED DEFAULT NULL,
  action      VARCHAR(100) NOT NULL,
  old_value   TEXT DEFAULT NULL,
  new_value   TEXT DEFAULT NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX idx_project_id (project_id),
  INDEX idx_user_id    (user_id),
  CONSTRAINT fk_log_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
  CONSTRAINT fk_log_user    FOREIGN KEY (user_id)    REFERENCES users(id)    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ── Seed: default admin user ──────────────────────────────────
-- Password: Admin1234! → change immediately after first login!
-- Hash generated with bcrypt rounds=12
INSERT IGNORE INTO users
  (first_name, last_name, email, password_hash, role, is_active)
VALUES
  (
    'Admin', 'VideoPro',
    'admin@videopro.at',
    '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBP36KGMdZLaJK', -- Admin1234!
    'admin', 1
  );

SET FOREIGN_KEY_CHECKS = 1;
