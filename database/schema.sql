-- Optional: the app creates these tables automatically on first use.
-- Run this in phpMyAdmin if you prefer to create them yourself.
CREATE TABLE IF NOT EXISTS inquiries (
  id CHAR(36) NOT NULL PRIMARY KEY,
  contact_name VARCHAR(120) NOT NULL,
  contact_email VARCHAR(254) NOT NULL,
  phone VARCHAR(40) NULL,
  organization VARCHAR(160) NULL,
  interest VARCHAR(60) NOT NULL,
  message TEXT NOT NULL,
  preferred_date DATE NULL,
  child_age INT NULL,
  participant_count INT NULL,
  activity_preferences VARCHAR(500) NULL,
  created_at DATETIME(3) NOT NULL,
  reviewed_at DATETIME(3) NULL,
  INDEX idx_inquiries_created (created_at)
) CHARACTER SET utf8mb4;

CREATE TABLE IF NOT EXISTS registrations (
  id CHAR(36) NOT NULL PRIMARY KEY,
  guardian_name VARCHAR(120) NOT NULL,
  guardian_email VARCHAR(254) NOT NULL,
  guardian_phone VARCHAR(40) NULL,
  participant_name VARCHAR(80) NOT NULL,
  participant_age INT NOT NULL,
  program VARCHAR(120) NOT NULL,
  preferred_session VARCHAR(160) NULL,
  notes TEXT NULL,
  guardian_consent_at DATETIME(3) NOT NULL,
  created_at DATETIME(3) NOT NULL,
  reviewed_at DATETIME(3) NULL,
  INDEX idx_registrations_created (created_at)
) CHARACTER SET utf8mb4;
