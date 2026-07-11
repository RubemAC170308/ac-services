-- ============================================================
-- AC Services - Base de dados "portfolio"
-- Importa este ficheiro no phpMyAdmin, MySQL Workbench, ou via:
-- mysql -u root -p < database/portfolio.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS ac_services CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ac_services;

-- Utilizadores administradores (painel de gestão)
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  senha VARCHAR(255) NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Projetos do portfólio
CREATE TABLE IF NOT EXISTS projetos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  categoria VARCHAR(100) NOT NULL,
  descricao TEXT NOT NULL,
  tecnologias VARCHAR(255),
  imagem VARCHAR(255),
  link_externo VARCHAR(255),
  destaque BOOLEAN DEFAULT FALSE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Mensagens recebidas pelo formulário de contacto
CREATE TABLE IF NOT EXISTS mensagens (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL,
  assunto VARCHAR(200),
  mensagem TEXT NOT NULL,
  lida BOOLEAN DEFAULT FALSE,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Projetos de exemplo (podes apagar depois no painel admin)
INSERT INTO projetos (titulo, categoria, descricao, tecnologias, destaque) VALUES
('Sistema de Gestão de Terminal', 'Sistemas', 'Plataforma para gestão de operações e controlo de terminal de transportes, com módulos de registo e relatórios.', 'Node.js, Express, MySQL', TRUE),
('Sistema de Estoque', 'Sistemas', 'Sistema de controlo de inventário com alertas de stock mínimo e relatórios de movimentação.', 'Node.js, Express, MySQL', TRUE),
('Sistema Agrícola', 'Sistemas', 'Plataforma de apoio a pequenos agricultores para acesso a sementes e insumos via USSD e M-Pesa.', 'Node.js, USSD, M-Pesa API', TRUE),
('Portfólio AC Services', 'Sites', 'Site institucional e portfólio profissional da AC Services.', 'Node.js, Express, EJS, MySQL', FALSE),
('Projetos da Faculdade', 'Académico', 'Conjunto de trabalhos académicos em redes de computadores e engenharia de software.', 'GNS3, Packet Tracer, HTML/CSS', FALSE);

-- Nota: a conta de administrador é criada automaticamente no primeiro
-- arranque do servidor, usando ADMIN_EMAIL e ADMIN_PASSWORD do ficheiro .env
