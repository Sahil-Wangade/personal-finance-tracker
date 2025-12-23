CREATE DATABASE personal_finance;
USE personal_finance;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50)
);

CREATE TABLE categories (
  category_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  type ENUM('income','expense')
);

CREATE TABLE transactions (
  transaction_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  category_id INT,
  amount DECIMAL(10,2),
  txn_type ENUM('income','expense'),
  txn_date DATE,
  FOREIGN KEY (user_id) REFERENCES users(user_id),
  FOREIGN KEY (category_id) REFERENCES categories(category_id)
);

INSERT INTO users (username) VALUES ('Alice');

INSERT INTO categories (name, type) VALUES
('Salary','income'),
('Groceries','expense'),
('Rent','expense');

INSERT INTO transactions VALUES
(1,1,1,2500,'income','2025-11-01'),
(2,1,2,200,'expense','2025-11-05'),
(3,1,3,800,'expense','2025-11-03');
