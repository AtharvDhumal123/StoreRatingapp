
-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    address VARCHAR(400),
    role ENUM('ADMIN', 'USER', 'OWNER') DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Stores Table
CREATE TABLE stores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    address VARCHAR(400),
    owner_id INT,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Ratings Table
CREATE TABLE ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    store_id INT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_rating (user_id, store_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (store_id) REFERENCES stores(id) ON DELETE CASCADE
);

-- Insert a default admin user (password = Admin@123)
INSERT INTO users (name, email, password, role, address)
VALUES (
    'System Admin',
    'admin@example.com',
    '$2a$10$0GcqO.5uUvJ5OJh8y.LqQe6YjZmWvVUzN/uJH7ZyEAKuTo95Ofi.m', -- bcrypt hash of Admin@123
    'ADMIN',
    'Head Office'
);

-- Insert some sample stores
INSERT INTO stores (name, email, address)
VALUES 
('Cafe Mocha', 'cafemocha@example.com', 'Main Street, City'),
('Pizza Point', 'pizzapoint@example.com', 'Park Avenue, City'),
('Burger Hub', 'burgerhub@example.com', 'Downtown, City');
