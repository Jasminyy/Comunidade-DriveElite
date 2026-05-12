-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: comunidade_driveelite
-- ------------------------------------------------------
-- Server version	8.4.3

/*!40101 SET CHARACTER_SET_CLIENT=utf8mb4 */;
/*!40101 SET CHARACTER_SET_RESULTS=utf8mb4 */;
/*!40101 SET COLLATION_CONNECTION=utf8mb4_unicode_ci */;


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `usuarios`
--

CREATE DATABASE IF NOT EXISTS comunidade_driveelite DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE comunidade_driveelite;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS comentarios;
DROP TABLE IF EXISTS likes;
DROP TABLE IF EXISTS acoes;
DROP TABLE IF EXISTS usuarios;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE usuarios (
  idusuarios INT NOT NULL AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  senha VARCHAR(255) NOT NULL,
  avatar VARCHAR(500) DEFAULT NULL,
  criado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (idusuarios),
  UNIQUE KEY email_UNIQUE (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO usuarios (idusuarios, nome, email, senha, avatar, criado) VALUES
(1, 'Gustavo Silva', 'gustavo@driveelite.com', '$2b$10$s/DrQKYN01ykdtO4vEHBbeeVbBFoD5baPAU5rd6mxgkbJ2eaqVbEC', 'https://api.dicebear.com/9.x/initials/svg?seed=Gustavo%20Silva&backgroundColor=111827&textColor=ffffff', '2026-05-04 14:32:00'),
(2, 'Rafa Oliveira', 'rafa@driveelite.com', '$2b$10$s/DrQKYN01ykdtO4vEHBbeeVbBFoD5baPAU5rd6mxgkbJ2eaqVbEC', 'https://api.dicebear.com/9.x/initials/svg?seed=Rafa%20Oliveira&backgroundColor=991b1b&textColor=ffffff', '2026-05-04 12:15:00'),
(3, 'Léo Martins', 'leo@driveelite.com', '$2b$10$s/DrQKYN01ykdtO4vEHBbeeVbBFoD5baPAU5rd6mxgkbJ2eaqVbEC', 'https://api.dicebear.com/9.x/initials/svg?seed=Leo%20Martins&backgroundColor=374151&textColor=ffffff', '2026-05-04 10:05:00'),
(4, 'Juliana Costa', 'juliana@driveelite.com', '$2b$10$s/DrQKYN01ykdtO4vEHBbeeVbBFoD5baPAU5rd6mxgkbJ2eaqVbEC', 'https://api.dicebear.com/9.x/initials/svg?seed=Juliana%20Costa&backgroundColor=78350f&textColor=ffffff', '2026-05-04 08:45:00');