-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: comunidade_driveelite
-- ------------------------------------------------------
-- Server version	8.4.3

/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `acoes`
--

DROP TABLE IF EXISTS `acoes`;
CREATE TABLE acoes (
  idacoes INT NOT NULL AUTO_INCREMENT,
  usuarios_id INT NOT NULL,
  titulo VARCHAR(255) NOT NULL,
  descricao TEXT NOT NULL,
  imagem VARCHAR(500) DEFAULT NULL,
  tipo VARCHAR(50) NOT NULL,
  criado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (idacoes),
  KEY fk_acoes_usuarios_idx (usuarios_id),
  CONSTRAINT fk_acoes_usuarios FOREIGN KEY (usuarios_id) REFERENCES usuarios (idusuarios) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO acoes (idacoes, usuarios_id, titulo, descricao, imagem, tipo, criado) VALUES
(1, 1, 'Novo projeto concluído! Audi RS7', 'Muito feliz com o resultado desse projeto. Cada detalhe pensado para performance e elegância. O que acharam?', 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80', 'CARROS', '2026-05-04 14:32:00'),
(2, 2, 'Encontro noturno em Floripa', 'Que encontro incrível! Obrigado a todos que participaram. Até o próximo!', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80', 'EVENTOS', '2026-05-04 12:15:00'),
(3, 3, 'Dica: cuidados com os pneus', 'Manter a calibragem em dia faz toda a diferença na segurança e no consumo do seu carro.', 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=600&q=80', 'DICAS', '2026-05-04 10:05:00'),
(4, 4, 'Avaliação: Jeep Compass 2025', 'Dirigi o novo Compass e trouxe minha opinião sincera sobre desempenho, conforto e tecnologia.', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80', 'AVALIAÇÕES', '2026-05-04 08:45:00');

/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;
/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-05  8:59:59
