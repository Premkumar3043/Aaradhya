CREATE TABLE IF NOT EXISTS temples (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  sort_order INT NOT NULL,
  details JSON NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS packages (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  price INT UNSIGNED NOT NULL,
  sort_order INT NOT NULL,
  details JSON NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS package_temples (
  package_id VARCHAR(50) NOT NULL,
  temple_id VARCHAR(50) NOT NULL,
  stop_number INT NOT NULL,
  PRIMARY KEY (package_id, temple_id),
  FOREIGN KEY (package_id) REFERENCES packages(id),
  FOREIGN KEY (temple_id) REFERENCES temples(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS enquiries (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  temple_id VARCHAR(50),
  package_id VARCHAR(50),
  start_date DATE,
  end_date DATE,
  flexible BOOLEAN NOT NULL,
  adults TINYINT UNSIGNED NOT NULL,
  children TINYINT UNSIGNED NOT NULL,
  seniors TINYINT UNSIGNED NOT NULL,
  travel VARCHAR(40) NOT NULL,
  stay VARCHAR(40),
  needs JSON NOT NULL,
  preferred_language VARCHAR(40) NOT NULL,
  notes VARCHAR(500) NOT NULL,
  traveller_name VARCHAR(100) NOT NULL,
  contact VARCHAR(160) NOT NULL,
  consent BOOLEAN NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (temple_id) REFERENCES temples(id),
  FOREIGN KEY (package_id) REFERENCES packages(id),
  CHECK ((temple_id IS NULL) <> (package_id IS NULL)),
  CHECK (adults + seniors >= 1),
  CHECK (consent = 1)
) ENGINE=InnoDB;
