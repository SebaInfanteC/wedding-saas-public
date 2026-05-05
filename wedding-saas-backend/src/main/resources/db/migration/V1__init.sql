-- MVP schema (MariaDB) for Wedding SaaS
-- Flyway migration V1

CREATE TABLE accounts (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE users (
  id CHAR(36) PRIMARY KEY,
  account_id CHAR(36) NOT NULL,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_account FOREIGN KEY (account_id) REFERENCES accounts(id),
  CONSTRAINT uq_users_email UNIQUE (email)
) ENGINE=InnoDB;

CREATE TABLE wedding_sites (
  id CHAR(36) PRIMARY KEY,
  account_id CHAR(36) NOT NULL,
  slug VARCHAR(100) NOT NULL,
  title VARCHAR(255) NOT NULL,
  bride_name VARCHAR(120) NOT NULL,
  groom_name VARCHAR(120) NOT NULL,
  event_date_time DATETIME NULL,
  timezone VARCHAR(50) NOT NULL DEFAULT 'UTC',
  venue_name VARCHAR(255) NULL,
  venue_address VARCHAR(255) NULL,
  venue_lat DECIMAL(10,7) NULL,
  venue_lng DECIMAL(10,7) NULL,
  hero_image_url VARCHAR(1024) NULL,
  published TINYINT(1) NOT NULL DEFAULT 0,
  published_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_wedding_sites_account FOREIGN KEY (account_id) REFERENCES accounts(id),
  CONSTRAINT uq_wedding_sites_slug UNIQUE (slug)
) ENGINE=InnoDB;

CREATE TABLE wedding_module_configs (
  id CHAR(36) PRIMARY KEY,
  wedding_site_id CHAR(36) NOT NULL,
  module_key VARCHAR(60) NOT NULL,
  enabled TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  config_json JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_module_configs_site FOREIGN KEY (wedding_site_id) REFERENCES wedding_sites(id),
  CONSTRAINT uq_module_site_key UNIQUE (wedding_site_id, module_key)
) ENGINE=InnoDB;

CREATE TABLE guests (
  id CHAR(36) PRIMARY KEY,
  wedding_site_id CHAR(36) NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NULL,
  phone VARCHAR(50) NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_guests_site FOREIGN KEY (wedding_site_id) REFERENCES wedding_sites(id),
  INDEX idx_guests_site (wedding_site_id),
  INDEX idx_guests_status (status)
) ENGINE=InnoDB;

CREATE TABLE rsvp_events (
  id CHAR(36) PRIMARY KEY,
  guest_id CHAR(36) NOT NULL,
  response VARCHAR(20) NOT NULL,
  metadata_json JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_rsvp_events_guest FOREIGN KEY (guest_id) REFERENCES guests(id),
  INDEX idx_rsvp_guest (guest_id)
) ENGINE=InnoDB;

CREATE TABLE plans (
  id CHAR(36) PRIMARY KEY,
  plan_key VARCHAR(50) NOT NULL,
  name VARCHAR(120) NOT NULL,
  price_cents INT NOT NULL,
  currency VARCHAR(10) NOT NULL DEFAULT 'USD',
  active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT uq_plans_key UNIQUE (plan_key)
) ENGINE=InnoDB;

CREATE TABLE purchases (
  id CHAR(36) PRIMARY KEY,
  account_id CHAR(36) NOT NULL,
  plan_id CHAR(36) NOT NULL,
  provider VARCHAR(50) NOT NULL,
  provider_ref VARCHAR(255) NULL,
  status VARCHAR(30) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_purchases_account FOREIGN KEY (account_id) REFERENCES accounts(id),
  CONSTRAINT fk_purchases_plan FOREIGN KEY (plan_id) REFERENCES plans(id),
  INDEX idx_purchases_account (account_id)
) ENGINE=InnoDB;

-- Seed a couple of plans (ids are set in app in later migrations; for now keep optional)
