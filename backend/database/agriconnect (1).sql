-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 09, 2026 at 08:40 AM
-- Server version: 10.4.24-MariaDB
-- PHP Version: 7.4.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `agriconnect`
--

-- --------------------------------------------------------

--
-- Table structure for table `buyer_profiles`
--

CREATE TABLE `buyer_profiles` (
  `buyer_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `telephone_number` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `buyer_profiles`
--

INSERT INTO `buyer_profiles` (`buyer_id`, `user_id`, `telephone_number`, `created_at`, `updated_at`) VALUES
(1, 3, '+250789615192', '2026-11-18 08:08:31', '2026-11-18 08:08:31'),
(2, 12, '+250781234569', '2026-11-18 09:30:22', '2026-11-18 09:30:22'),
(3, 14, '+250781234512', '2026-11-20 06:16:55', '2026-11-20 06:16:55'),
(4, 18, '+250781234515', '2026-11-23 11:28:18', '2026-11-23 11:28:18'),
(5, 20, '+250781234519', '2026-11-23 12:02:10', '2026-11-23 12:02:10'),
(6, 24, '+250788123459', '2026-12-04 06:51:37', '2026-12-04 06:51:37');

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `category_id` int(11) NOT NULL,
  `category_name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`category_id`, `category_name`, `description`) VALUES
(1, 'Demo Produce', 'Demo category for local testing; safe to remove when no longer needed.'),
(2, 'Cereals and grains', 'AgriConnect marketplace category.'),
(3, 'Fruits', 'AgriConnect marketplace category.'),
(4, 'Vegetables', 'AgriConnect marketplace category.'),
(5, 'Legumes', 'AgriConnect marketplace category.'),
(6, 'Root and tuber crops', 'AgriConnect marketplace category.'),
(7, 'Livestock and animal products', 'AgriConnect marketplace category.'),
(8, 'Other agricultural products', 'AgriConnect marketplace category.');

-- --------------------------------------------------------

--
-- Table structure for table `cells`
--

CREATE TABLE `cells` (
  `cell_id` int(11) NOT NULL,
  `sector_id` int(11) NOT NULL,
  `cell_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `cells`
--

INSERT INTO `cells` (`cell_id`, `sector_id`, `cell_name`) VALUES
(1, 1, 'Demo Cell');

-- --------------------------------------------------------

--
-- Table structure for table `districts`
--

CREATE TABLE `districts` (
  `district_id` int(11) NOT NULL,
  `district_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `districts`
--

INSERT INTO `districts` (`district_id`, `district_name`) VALUES
(1, 'Demo District');

-- --------------------------------------------------------

--
-- Table structure for table `farmer_profiles`
--

CREATE TABLE `farmer_profiles` (
  `farmer_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `village_id` int(11) NOT NULL,
  `farm_description` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `farmer_profiles`
--

INSERT INTO `farmer_profiles` (`farmer_id`, `user_id`, `village_id`, `farm_description`, `created_at`, `updated_at`) VALUES
(1, 4, 1, NULL, '2026-11-18 08:08:32', '2026-11-18 08:08:32'),
(3, 6, 1, NULL, '2026-11-18 09:02:48', '2026-11-18 09:02:48'),
(5, 13, 1, NULL, '2026-11-20 06:08:26', '2026-11-20 06:08:26'),
(6, 17, 1, NULL, '2026-11-20 06:25:50', '2026-11-20 06:25:50'),
(7, 21, 1, 'I grow beans and maize.', '2026-11-23 12:05:00', '2026-11-23 13:59:14'),
(8, 22, 1, NULL, '2026-12-04 06:29:09', '2026-12-04 06:29:09');

-- --------------------------------------------------------

--
-- Table structure for table `inquiries`
--

CREATE TABLE `inquiries` (
  `inquiry_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `buyer_id` int(11) NOT NULL,
  `requested_quantity` decimal(12,2) NOT NULL,
  `message` text DEFAULT NULL,
  `inquiry_status` enum('pending','accepted','rejected','closed') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `inquiries`
--

INSERT INTO `inquiries` (`inquiry_id`, `product_id`, `buyer_id`, `requested_quantity`, `message`, `inquiry_status`, `created_at`) VALUES
(1, 1, 14, '5.00', 'Hello, is this product available for purchase?', 'pending', '2026-11-20 08:33:15'),
(2, 11, 24, '5.00', 'Hello, I am interested in buying this product. Is it available?', 'accepted', '2026-12-04 07:38:05');

-- --------------------------------------------------------

--
-- Table structure for table `inquiry_responses`
--

CREATE TABLE `inquiry_responses` (
  `response_id` int(11) NOT NULL,
  `inquiry_id` int(11) NOT NULL,
  `farmer_id` int(11) NOT NULL,
  `response_message` text NOT NULL,
  `response_type` enum('accepted','rejected','message') NOT NULL DEFAULT 'message',
  `responded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `inquiry_responses`
--

INSERT INTO `inquiry_responses` (`response_id`, `inquiry_id`, `farmer_id`, `response_message`, `response_type`, `responded_at`) VALUES
(1, 2, 8, 'Your inquiry is accepted. The product is available.', 'accepted', '2026-12-04 08:13:27');

-- --------------------------------------------------------

--
-- Table structure for table `listing_reports`
--

CREATE TABLE `listing_reports` (
  `report_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `reporter_id` int(11) NOT NULL,
  `reason` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `report_status` enum('pending','reviewed','resolved','dismissed') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `moderation_actions`
--

CREATE TABLE `moderation_actions` (
  `action_id` int(11) NOT NULL,
  `admin_id` int(11) NOT NULL,
  `product_id` int(11) DEFAULT NULL,
  `user_id` int(11) DEFAULT NULL,
  `action_type` varchar(100) NOT NULL,
  `reason` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `moderation_actions`
--

INSERT INTO `moderation_actions` (`action_id`, `admin_id`, `product_id`, `user_id`, `action_type`, `reason`, `created_at`) VALUES
(1, 2, NULL, 3, 'ACCOUNT_SUSPENDED', 'Admin status-flow verification', '2026-11-18 09:10:00'),
(2, 2, NULL, 3, 'ACCOUNT_ACTIVATED', 'Restore demo buyer after verification', '2026-11-18 09:10:00'),
(3, 2, NULL, 1, 'ACCOUNT_DEACTIVATED', 'Account deactivated by administrator', '2026-11-18 09:47:25'),
(4, 2, NULL, 6, 'ACCOUNT_DEACTIVATED', 'Account deactivated by administrator', '2026-11-18 09:48:55'),
(5, 2, NULL, 6, 'ACCOUNT_REACTIVATED', 'Buyer account reviewed', '2026-11-18 10:17:16');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `product_id` int(11) NOT NULL,
  `farmer_id` int(11) NOT NULL,
  `category_id` int(11) NOT NULL,
  `village_id` int(11) NOT NULL,
  `product_name` varchar(150) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(12,2) NOT NULL,
  `unit_of_measurement` varchar(50) NOT NULL,
  `available_quantity` decimal(12,2) NOT NULL DEFAULT 0.00,
  `availability_status` enum('available','unavailable') NOT NULL DEFAULT 'available',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `archived_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`product_id`, `farmer_id`, `category_id`, `village_id`, `product_name`, `description`, `price`, `unit_of_measurement`, `available_quantity`, `availability_status`, `created_at`, `updated_at`, `archived_at`) VALUES
(1, 3, 1, 1, 'Fresh Beans', 'Recently harvested beans', '1800.00', 'kg', '40.00', 'available', '2026-11-18 11:23:05', '2026-11-18 11:23:05', NULL),
(2, 6, 1, 1, 'Fresh Maize', 'Recently harvested maize', '1800.00', 'kg', '40.00', 'available', '2026-11-20 06:44:20', '2026-11-20 06:44:20', NULL),
(3, 7, 1, 1, 'Red Beans', 'Harvested this season', '1200.00', 'kg', '80.00', 'available', '2026-11-23 12:23:41', '2026-11-23 12:23:41', NULL),
(4, 7, 1, 1, 'White Maize', 'Dry maize grain', '900.00', 'kg', '120.00', 'available', '2026-11-23 12:23:42', '2026-11-23 12:23:42', NULL),
(5, 8, 1, 1, 'Red Beans', 'Freshly harvested red beans', '1200.00', 'kg', '80.00', 'available', '2026-12-04 06:43:55', '2026-12-04 06:43:55', NULL),
(6, 8, 1, 1, 'potatoes', 'Freshly harvested red beans', '1200.00', 'kg', '80.00', 'available', '2026-12-04 06:44:54', '2026-12-04 06:44:54', NULL),
(7, 8, 1, 1, 'cassava', 'Freshly harvested red beans', '1200.00', 'kg', '80.00', 'available', '2026-12-04 06:45:06', '2026-12-04 06:45:06', NULL),
(8, 8, 1, 1, 'irish potatoes', 'Freshly harvested red beans', '1200.00', 'kg', '80.00', 'available', '2026-12-04 06:45:22', '2026-12-04 06:45:22', NULL),
(9, 8, 1, 1, 'maize', 'Freshly harvested red beans', '1200.00', 'kg', '80.00', 'available', '2026-12-04 06:45:29', '2026-12-04 06:45:29', NULL),
(10, 8, 1, 1, 'sorghm', 'Freshly harvested red beans', '1200.00', 'kg', '80.00', 'available', '2026-12-04 06:45:47', '2026-12-04 06:45:47', NULL),
(11, 8, 1, 1, 'mutiki beans', 'Freshly harvested red beans', '1200.00', 'kg', '80.00', 'available', '2026-12-04 07:34:42', '2026-12-04 07:34:42', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `product_images`
--

CREATE TABLE `product_images` (
  `image_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `image_url` varchar(500) NOT NULL,
  `uploaded_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------

--
-- Table structure for table `revoked_tokens`
--

CREATE TABLE `revoked_tokens` (
  `jti_hash` char(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `user_id` int(11) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `revoked_tokens`
--

INSERT INTO `revoked_tokens` (`jti_hash`, `user_id`, `expires_at`, `created_at`) VALUES
('dd96c51865cd90d2202f003a7c8387dbe85ebfd9065ebcd0594e632e0640e71a', 17, '2026-11-20 12:36:29', '2026-11-20 10:37:30');

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `role_id` int(11) NOT NULL,
  `role_name` varchar(50) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`role_id`, `role_name`, `description`) VALUES
(1, 'farmer', NULL),
(2, 'buyer', NULL),
(3, 'admin', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `sectors`
--

CREATE TABLE `sectors` (
  `sector_id` int(11) NOT NULL,
  `district_id` int(11) NOT NULL,
  `sector_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `sectors`
--

INSERT INTO `sectors` (`sector_id`, `district_id`, `sector_name`) VALUES
(1, 1, 'Demo Sector');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `role_id` int(11) NOT NULL,
  `full_name` varchar(150) NOT NULL,
  `email` varchar(150) NOT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `profile_picture_url` varchar(500) DEFAULT NULL,
  `password_hash` varchar(255) NOT NULL,
  `account_status` enum('active','suspended','inactive') NOT NULL DEFAULT 'active',
  `token_version` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `must_change_password` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `role_id`, `full_name`, `email`, `phone_number`, `profile_picture_url`, `password_hash`, `account_status`, `token_version`, `must_change_password`, `created_at`, `updated_at`) VALUES
(1, 2, 'John Buyer', 'johnbuyer@example.com', '0781234567', NULL, '$2a$12$BTZyrc4sPdXaIbfJxQ5I.eskvTRLknhMFDRq5neZVD7PtB1NSU03S', 'inactive', 1, 0, '2026-11-17 09:28:23', '2026-11-18 09:47:25'),
(2, 3, 'Administrator', 'admin@gmail.com', NULL, NULL, '$2b$12$uh2W.FauNF0cxgxjPnsK7Ost6ryMuaGHexzwxH.vX01edKZbulrXC', 'active', 1, 0, '2026-11-17 10:02:26', '2026-11-18 08:06:42'),
(3, 2, 'Demo Buyer', 'demo.buyer.1794989308369@example.test', '+250789615192', NULL, '$2b$12$M4.S4YveRePcR8w3.rISuOhMu5.K9ikaoIFvWyvaShxlwnGZaoJv2', 'active', 2, 0, '2026-11-18 08:08:31', '2026-11-18 09:10:00'),
(4, 1, 'Demo Farmer', 'demo.farmer.1794989308369@example.test', '+250788970718', NULL, '$2b$12$lJoHD/8msrAKyoE5Ed3K5eQjK5QJmk8WA4uOkKOdfDszZqeJnKmRq', 'active', 0, 0, '2026-11-18 08:08:32', '2026-11-18 08:08:32'),
(6, 1, 'Aline Uwimana', 'aline@example.test', '+250781234567', NULL, '$2b$12$K8XME9J4IA7XLkYSilY/buIu5Oikha3cGjgRpktBz8pSYPtCp0S72', 'active', 3, 0, '2026-11-18 09:02:48', '2026-11-18 10:26:51'),
(12, 2, 'Jean Bosco', 'jean.bosco@example.test', '+250781234569', NULL, '$2b$12$qByXMsYvDIo/pL8/POwjtuZgdfOFsThuHQPAR5srcBnxC2EZG9gGC', 'active', 0, 1, '2026-11-18 09:30:22', '2026-11-18 09:30:22'),
(13, 1, 'uwayo confiance', 'confianceuwayo9@example.test', '+250792207611', NULL, '$2b$12$763JD3ZTXb.ZKztfHoh9iepJ1Jz4RZNczF5R3TL7crd6kHjg54NOO', 'active', 0, 1, '2026-11-20 06:08:26', '2026-11-20 06:08:26'),
(14, 2, 'LILIANE UWINEZA', 'lilianeuwaineza@example.test', '+250781234512', NULL, '$2b$12$WerHvGX7P8mqW4ry5kHs.eX9GSlhtLzq6c3bOPzuyNAEmbZJcHlYK', 'active', 1, 0, '2026-11-20 06:16:55', '2026-11-20 09:14:36'),
(17, 1, 'uwayo confiance', 'confianceuwayo@example.test', '+250792207612', NULL, '$2b$12$NtuyktrduJOH6qZz9iAlsOQ9UB0GWZUTutMj5sHTRNby94IZi8OZu', 'active', 1, 0, '2026-11-20 06:25:50', '2026-11-20 07:33:30'),
(18, 2, 'wivine IRATUZI', 'wivine@example.test', '+250781234515', NULL, '$2b$12$uFqdoYPiXca3acmbn75Vv.4IMhUBHmXJwCp5NVP3N0MNT2UhL3ThS', 'active', 0, 1, '2026-11-23 11:28:18', '2026-11-23 11:28:18'),
(20, 2, 'kwizera david', 'kwizera@example.test', '+250781234519', NULL, '$2b$12$VPGJ9sUz/dxU0WoB2iSbnuRXFGF6694eGVqPbinvj5JPmwVQHGtSu', 'active', 0, 1, '2026-11-23 12:02:10', '2026-11-23 12:02:10'),
(21, 1, 'Aline Uwimana', 'aline.unique@example.com', '+250788123456', NULL, '$2b$12$TrsrqsbXyTqf5XvdWqfJSe6alEyXm2GD4qOrZCZvg754BDnW24fO6', 'active', 1, 0, '2026-11-23 12:05:00', '2026-11-23 13:14:32'),
(22, 1, 'Alain', 'alain@gmail.com', '+250788123458', NULL, '$2b$12$PmAbxUHtC8sAguMB4W/wF.TbybNx3R7wTW/5t19g3ALhcTOATwc/q', 'active', 1, 0, '2026-12-04 06:29:09', '2026-12-04 07:35:30'),
(24, 2, 'Alain', 'alainnyagatare@gmail.com', '+250788123459', NULL, '$2b$12$rVZIZwOeQDpVUilirCx8yOyVS12Z9UcLX.JhZXbkG1TPIUAtOtpPW', 'active', 1, 0, '2026-12-04 06:51:37', '2026-12-04 08:00:45');

-- --------------------------------------------------------

--
-- Table structure for table `villages`
--

CREATE TABLE `villages` (
  `village_id` int(11) NOT NULL,
  `cell_id` int(11) NOT NULL,
  `village_name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `villages`
--

INSERT INTO `villages` (`village_id`, `cell_id`, `village_name`) VALUES
(1, 1, 'Demo Village');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `buyer_profiles`
--
ALTER TABLE `buyer_profiles`
  ADD PRIMARY KEY (`buyer_id`),
  ADD UNIQUE KEY `user_id` (`user_id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`category_id`),
  ADD UNIQUE KEY `category_name` (`category_name`);

--
-- Indexes for table `cells`
--
ALTER TABLE `cells`
  ADD PRIMARY KEY (`cell_id`),
  ADD UNIQUE KEY `sector_id` (`sector_id`,`cell_name`);

--
-- Indexes for table `districts`
--
ALTER TABLE `districts`
  ADD PRIMARY KEY (`district_id`),
  ADD UNIQUE KEY `district_name` (`district_name`);

--
-- Indexes for table `farmer_profiles`
--
ALTER TABLE `farmer_profiles`
  ADD PRIMARY KEY (`farmer_id`),
  ADD UNIQUE KEY `user_id` (`user_id`),
  ADD KEY `fk_farmer_village` (`village_id`);

--
-- Indexes for table `inquiries`
--
ALTER TABLE `inquiries`
  ADD PRIMARY KEY (`inquiry_id`),
  ADD KEY `fk_inquiries_product` (`product_id`),
  ADD KEY `fk_inquiries_buyer` (`buyer_id`),
  ADD KEY `idx_inquiry_status` (`inquiry_status`);

--
-- Indexes for table `inquiry_responses`
--
ALTER TABLE `inquiry_responses`
  ADD PRIMARY KEY (`response_id`),
  ADD KEY `fk_responses_inquiry` (`inquiry_id`),
  ADD KEY `fk_responses_farmer` (`farmer_id`);

--
-- Indexes for table `listing_reports`
--
ALTER TABLE `listing_reports`
  ADD PRIMARY KEY (`report_id`),
  ADD KEY `fk_reports_product` (`product_id`),
  ADD KEY `fk_reports_reporter` (`reporter_id`);

--
-- Indexes for table `moderation_actions`
--
ALTER TABLE `moderation_actions`
  ADD PRIMARY KEY (`action_id`),
  ADD KEY `fk_moderation_admin` (`admin_id`),
  ADD KEY `fk_moderation_product` (`product_id`),
  ADD KEY `fk_moderation_user` (`user_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`product_id`),
  ADD KEY `fk_products_farmer` (`farmer_id`),
  ADD KEY `fk_products_category` (`category_id`),
  ADD KEY `fk_products_village` (`village_id`),
  ADD KEY `idx_product_name` (`product_name`),
  ADD KEY `idx_product_status` (`availability_status`);

--
-- Indexes for table `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`image_id`),
  ADD KEY `fk_images_product` (`product_id`);

--
-- Indexes for table `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  ADD PRIMARY KEY (`jti_hash`),
  ADD KEY `idx_revoked_tokens_expiry` (`expires_at`),
  ADD KEY `fk_revoked_tokens_user` (`user_id`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`role_id`),
  ADD UNIQUE KEY `role_name` (`role_name`);

--
-- Indexes for table `sectors`
--
ALTER TABLE `sectors`
  ADD PRIMARY KEY (`sector_id`),
  ADD UNIQUE KEY `district_id` (`district_id`,`sector_name`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `phone_number` (`phone_number`),
  ADD KEY `fk_users_roles` (`role_id`);

--
-- Indexes for table `villages`
--
ALTER TABLE `villages`
  ADD PRIMARY KEY (`village_id`),
  ADD UNIQUE KEY `cell_id` (`cell_id`,`village_name`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `buyer_profiles`
--
ALTER TABLE `buyer_profiles`
  MODIFY `buyer_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `category_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `cells`
--
ALTER TABLE `cells`
  MODIFY `cell_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `districts`
--
ALTER TABLE `districts`
  MODIFY `district_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `farmer_profiles`
--
ALTER TABLE `farmer_profiles`
  MODIFY `farmer_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `inquiries`
--
ALTER TABLE `inquiries`
  MODIFY `inquiry_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `inquiry_responses`
--
ALTER TABLE `inquiry_responses`
  MODIFY `response_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `listing_reports`
--
ALTER TABLE `listing_reports`
  MODIFY `report_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `moderation_actions`
--
ALTER TABLE `moderation_actions`
  MODIFY `action_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `product_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `product_images`
--
ALTER TABLE `product_images`
  MODIFY `image_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `role_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `sectors`
--
ALTER TABLE `sectors`
  MODIFY `sector_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `villages`
--
ALTER TABLE `villages`
  MODIFY `village_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `buyer_profiles`
--
ALTER TABLE `buyer_profiles`
  ADD CONSTRAINT `fk_buyer_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `cells`
--
ALTER TABLE `cells`
  ADD CONSTRAINT `fk_cells_sectors` FOREIGN KEY (`sector_id`) REFERENCES `sectors` (`sector_id`) ON UPDATE CASCADE;

--
-- Constraints for table `farmer_profiles`
--
ALTER TABLE `farmer_profiles`
  ADD CONSTRAINT `fk_farmer_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_farmer_village` FOREIGN KEY (`village_id`) REFERENCES `villages` (`village_id`) ON UPDATE CASCADE;

--
-- Constraints for table `inquiries`
--
ALTER TABLE `inquiries`
  ADD CONSTRAINT `fk_inquiries_buyer` FOREIGN KEY (`buyer_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_inquiries_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON UPDATE CASCADE;

--
-- Constraints for table `inquiry_responses`
--
ALTER TABLE `inquiry_responses`
  ADD CONSTRAINT `fk_responses_farmer` FOREIGN KEY (`farmer_id`) REFERENCES `farmer_profiles` (`farmer_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_responses_inquiry` FOREIGN KEY (`inquiry_id`) REFERENCES `inquiries` (`inquiry_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `listing_reports`
--
ALTER TABLE `listing_reports`
  ADD CONSTRAINT `fk_reports_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_reports_reporter` FOREIGN KEY (`reporter_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;

--
-- Constraints for table `moderation_actions`
--
ALTER TABLE `moderation_actions`
  ADD CONSTRAINT `fk_moderation_admin` FOREIGN KEY (`admin_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_moderation_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_moderation_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON UPDATE CASCADE;

--
-- Constraints for table `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`category_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_products_farmer` FOREIGN KEY (`farmer_id`) REFERENCES `farmer_profiles` (`farmer_id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_products_village` FOREIGN KEY (`village_id`) REFERENCES `villages` (`village_id`) ON UPDATE CASCADE;

--
-- Constraints for table `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `fk_images_product` FOREIGN KEY (`product_id`) REFERENCES `products` (`product_id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  ADD CONSTRAINT `fk_revoked_tokens_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) ON DELETE CASCADE;

--
-- Constraints for table `sectors`
--
ALTER TABLE `sectors`
  ADD CONSTRAINT `fk_sectors_districts` FOREIGN KEY (`district_id`) REFERENCES `districts` (`district_id`) ON UPDATE CASCADE;

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `fk_users_roles` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`) ON UPDATE CASCADE;

--
-- Constraints for table `villages`
--
ALTER TABLE `villages`
  ADD CONSTRAINT `fk_villages_cells` FOREIGN KEY (`cell_id`) REFERENCES `cells` (`cell_id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
