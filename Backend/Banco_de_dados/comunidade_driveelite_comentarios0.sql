-- MySQL dump 10.13  Distrib 8.0.43, for Win64 (x86_64)
--
-- Host: localhost    Database: comunidade_driveelite
-- ------------------------------------------------------
-- Server version	8.4.3


--
-- Table structure for table `comentarios`
--
/*!40101 SET @saved_cs_client = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;

CREATE TABLE comentarios (
  idcomentarios INT NOT NULL AUTO_INCREMENT,
  usuarios_id INT NOT NULL,
  acoes_id INT NOT NULL,
  conteudo TEXT NOT NULL,
  comentario_criado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (idcomentarios),
  KEY fk_comentarios_usuarios_idx (usuarios_id),
  KEY fk_comentarios_acoes_idx (acoes_id),
  CONSTRAINT fk_comentarios_acoes FOREIGN KEY (acoes_id) REFERENCES acoes (idacoes) ON DELETE CASCADE,
  CONSTRAINT fk_comentarios_usuarios FOREIGN KEY (usuarios_id) REFERENCES usuarios (idusuarios) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*!40101 SET character_set_client = @saved_cs_client */;
--
INSERT INTO comentarios (usuarios_id, acoes_id, conteudo, comentario_criado) VALUES
(2, 1, 'Ficou incrível!', '2026-05-04 15:00:00'),
(3, 2, 'Próximo eu vou!', '2026-05-04 12:45:00'),
(4, 3, 'Dica muito útil.', '2026-05-04 10:30:00'),
(1, 4, 'Boa avaliação!', '2026-05-04 09:20:00');
-- Dumping data for table `comentarios`
--

LOCK TABLES `comentarios` WRITE;

UNLOCK TABLES;


-- Dump completed on 2026-05-05  8:59:59
