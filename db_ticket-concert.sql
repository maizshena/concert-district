CREATE DATABASE `db_ticket-concert`;
use `db_ticket-concert`;

CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(191) NOT NULL,
  `email` VARCHAR(191) NOT NULL UNIQUE,
  `password` VARCHAR(191) NOT NULL,
  `role` ENUM('ADMIN', 'CUSTOMER') NOT NULL DEFAULT 'CUSTOMER',
  `is_verified` BOOLEAN NOT NULL DEFAULT false,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
);

CREATE TABLE `otps` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `code` VARCHAR(191) NOT NULL,
  `expires_at` DATETIME(3) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  INDEX `otps_user_id_idx` (`user_id`),
  CONSTRAINT `otps_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
);

CREATE TABLE `venues` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(191) NOT NULL,
  `location` VARCHAR(191) NOT NULL,
  `capacity` INT NOT NULL,
  `rental_price_per_day` DECIMAL(15, 2) NOT NULL,
  `image_url` VARCHAR(191)
);

CREATE TABLE `artists` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(191) NOT NULL,
  `bio` TEXT,
  `photo_url` VARCHAR(191)
);

CREATE TABLE `events` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `venue_id` INT NOT NULL,
  `title` VARCHAR(191) NOT NULL,
  `slug` VARCHAR(191) NOT NULL UNIQUE,
  `description` TEXT,
  `start_date` DATETIME(3) NOT NULL,
  `end_date` DATETIME(3) NOT NULL,
  `banner_url` VARCHAR(191),
  `is_closed` BOOLEAN NOT NULL DEFAULT false,
  INDEX `events_venue_id_idx` (`venue_id`),
  CONSTRAINT `events_venue_id_fkey` FOREIGN KEY (`venue_id`) REFERENCES `venues`(`id`)
);

CREATE TABLE `event_artists` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `event_id` INT NOT NULL,
  `artist_id` INT NOT NULL,
  UNIQUE KEY `event_artists_event_id_artist_id_key` (`event_id`, `artist_id`),
  CONSTRAINT `event_artists_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON DELETE CASCADE,
  CONSTRAINT `event_artists_artist_id_fkey` FOREIGN KEY (`artist_id`) REFERENCES `artists`(`id`) ON DELETE CASCADE
);

CREATE TABLE `ticket_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `event_id` INT NOT NULL,
  `category_name` VARCHAR(191) NOT NULL,
  `price` DECIMAL(15, 2) NOT NULL,
  `quota` INT NOT NULL,
  `sold` INT NOT NULL DEFAULT 0,
  INDEX `ticket_categories_event_id_idx` (`event_id`),
  CONSTRAINT `ticket_categories_event_id_fkey` FOREIGN KEY (`event_id`) REFERENCES `events`(`id`) ON DELETE CASCADE
);

CREATE TABLE `orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_number` VARCHAR(191) NOT NULL UNIQUE,
  `user_id` INT NOT NULL,
  `total_amount` DECIMAL(15, 2) NOT NULL,
  `status` ENUM('PENDING', 'PAID', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
  `expires_at` DATETIME(3) NOT NULL,
  `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  INDEX `orders_user_id_idx` (`user_id`),
  INDEX `orders_status_idx` (`status`),
  CONSTRAINT `orders_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`)
);

CREATE TABLE `tickets` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `order_id` INT NOT NULL,
  `ticket_category_id` INT NOT NULL,
  `ticket_code` VARCHAR(191) NOT NULL UNIQUE,
  `is_used` BOOLEAN NOT NULL DEFAULT false,
  `used_at` DATETIME(3),
  INDEX `tickets_order_id_idx` (`order_id`),
  INDEX `tickets_ticket_category_id_idx` (`ticket_category_id`),
  CONSTRAINT `tickets_order_id_fkey` FOREIGN KEY (`order_id`) REFERENCES `orders`(`id`) ON DELETE CASCADE,
  CONSTRAINT `tickets_ticket_category_id_fkey` FOREIGN KEY (`ticket_category_id`) REFERENCES `ticket_categories`(`id`)
);