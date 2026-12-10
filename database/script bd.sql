DROP DATABASE petconecta;
CREATE DATABASE petconecta;

USE petconecta;

CREATE TABLE endereco(
id_endereco INT PRIMARY KEY AUTO_INCREMENT,
uf VARCHAR(2) NOT NULL,
cidade  VARCHAR(100) NOT NULL,
bairro VARCHAR(100) NOT NULL,
rua VARCHAR(150) NOT NULL,
numero_casa INT
);  

CREATE TABLE ong(
id_ong INT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(150) NOT NULL,
cnpj  VARCHAR(18) UNIQUE NULL,
email VARCHAR(150),
telefone VARCHAR(20),
data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
id_endereco INT NOT NULL UNIQUE, FOREIGN KEY (id_endereco) REFERENCES endereco (id_endereco)
);

CREATE TABLE usuario(
id_usuario INT PRIMARY KEY AUTO_INCREMENT,
id_ong INT NOT NULL, FOREIGN KEY (id_ong) REFERENCES ong(id_ong),
perfil ENUM('VOLUNTARIO','COORDENADOR') NOT NULL DEFAULT 'VOLUNTARIO',
nome_completo VARCHAR(150) NOT NULL,
telefone VARCHAR(20) NOT NULL,
email VARCHAR(150) NOT NULL UNIQUE,
senha_hash VARCHAR(255) NOT NULL,
trocar_senha   BOOLEAN      NOT NULL DEFAULT FALSE,   -- TRUE = senha provisoria (troca no 1o acesso)
ativo BOOLEAN NOT NULL DEFAULT TRUE,
data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP 
);


CREATE TABLE animal(
id_animal  INT PRIMARY KEY AUTO_INCREMENT,
id_ong  INT NOT NULL, FOREIGN KEY (id_ong) REFERENCES ong(id_ong),
nome VARCHAR(100),
tipo ENUM('AVE','FELINO','CANINO') NOT NULL,
especie_raca VARCHAR(100) NOT NULL,       
sexo ENUM('FEMEA','MACHO') NOT NULL,
idade_estimada INT,                  
peso DECIMAL(6,2),
status  ENUM('ATIVO','ARQUIVADO') NOT NULL DEFAULT 'ATIVO', 
disponivel_adocao BOOLEAN NOT NULL DEFAULT TRUE,
data_chegada DATE NOT NULL,
adicionado_por INT NOT NULL, FOREIGN KEY (adicionado_por) REFERENCES usuario(id_usuario),
editado_por  INT NULL, FOREIGN KEY (editado_por) REFERENCES usuario(id_usuario),
ultima_edicao DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


CREATE TABLE prontuario(
id_prontuario INT PRIMARY KEY AUTO_INCREMENT,
id_animal INT NOT NULL UNIQUE, FOREIGN KEY (id_animal) REFERENCES animal(id_animal),
estado_saude ENUM('DOENTE', 'SAUDAVEL', 'EM_TRATAMENTO', 'CRITICO') NOT NULL DEFAULT 'SAUDAVEL',
castrado ENUM('SIM','NAO', 'NAO_SE_APLICA') NOT NULL DEFAULT 'NAO_SE_APLICA'
);

CREATE TABLE historico(
id_historico INT PRIMARY KEY AUTO_INCREMENT,
tipo ENUM('CONSULTA','EXAME','ACIDENTE','ATUALIZACAO_SAUDE', 'ADOCAO', 'OBITO') NOT NULL,
descricao TEXT,
data_emitido Date,
id_animal INT NOT NULL, FOREIGN KEY (id_animal) REFERENCES animal(id_animal) ON DELETE CASCADE,
id_prontuario INT NULL, FOREIGN KEY (id_prontuario) 	REFERENCES  prontuario(id_prontuario) ON DELETE CASCADE,
id_responsavel INT NULL, FOREIGN KEY (id_responsavel) REFERENCES usuario(id_usuario)
);

CREATE TABLE vacina(
id_vacina INT PRIMARY KEY AUTO_INCREMENT,
id_prontuario INT NOT NULL, FOREIGN KEY (id_prontuario) REFERENCES  prontuario(id_prontuario),
vacina VARCHAR(100) NOT NULL,
data_vacina Date
);

CREATE TABLE doenca(
id_doenca INT PRIMARY KEY AUTO_INCREMENT,
id_prontuario INT NOT NULL, FOREIGN KEY (id_prontuario) REFERENCES prontuario(id_prontuario),
nome_doenca VARCHAR(100) NOT NULL,
situacao_doenca ENUM('GRAVE', 'MODERADO')
);

CREATE TABLE prescricao(
id_prescricao INT PRIMARY KEY AUTO_INCREMENT,
id_prontuario INT NOT NULL, FOREIGN KEY (id_prontuario) REFERENCES prontuario(id_prontuario),
medicamento VARCHAR(100) NOT NULL, 
frequencia VARCHAR(100) NOT NULL, 
data_inicio DATE, 
data_final DATE
);


CREATE TABLE arquivamento(
id_arquivamento INT PRIMARY KEY AUTO_INCREMENT,
data_arquivamento DATE NOT NULL,
tipo BOOLEAN NOT NULL COMMENT 'TRUE = ADOCAO, FALSE = OBITO',
arquivado_por INT NOT NULL, FOREIGN KEY (arquivado_por) REFERENCES usuario(id_usuario),
id_animal INT NOT NULL UNIQUE, FOREIGN KEY (id_animal) REFERENCES animal(id_animal)
);

CREATE TABLE arquivamento_adocao(
id_arquivamento INT PRIMARY KEY, FOREIGN KEY (id_arquivamento) REFERENCES arquivamento(id_arquivamento),
data_adocao DATE NOT NULL
);


CREATE TABLE arquivamento_obito(
id_arquivamento INT PRIMARY KEY, FOREIGN KEY (id_arquivamento) REFERENCES arquivamento(id_arquivamento),
causa_morte VARCHAR(255) NOT NULL,
data_obito DATE NOT NULL
);

CREATE TABLE adotante(
id_adotante INT PRIMARY KEY AUTO_INCREMENT, 
id_arquivamento_adocao INT NOT NULL UNIQUE, FOREIGN KEY (id_arquivamento_adocao) REFERENCES arquivamento_adocao(id_arquivamento),
nome_completo VARCHAR(100) NOT NULL, 
telefone VARCHAR(20) NOT NULL, 
id_endereco INT NOT NULL UNIQUE, FOREIGN KEY (id_endereco) REFERENCES endereco (id_endereco)
); 

INSERT INTO endereco (id_endereco, uf, cidade, bairro, rua, numero_casa) VALUES
(1, 'PA', 'Marabá', 'Nova Marabá', 'Folha 31', 100),
(2, 'PA', 'Marabá', 'Cidade Nova', 'Rua das Flores', 123);

SELECT * FROM endereco;

INSERT INTO ong (id_ong, id_endereco, nome, cnpj, email, telefone) VALUES
(1, 1, 'Pet Conecta', '12.345.678/0001-90', 'contato@petconecta.org', '(94) 3300-0000'); 

SELECT * FROM ong;


INSERT INTO usuario (id_usuario, id_ong, perfil, nome_completo, telefone, email, senha_hash, trocar_senha) VALUES
(1, 1, 'COORDENADOR', 'Marcela', '(94) 90000-0001', 'marcela@ong.org', '$2b$10$bM7EK9yXolThqyemcCdv9eMTq1pwOR148I7/wo8BloypFmrrAVDre', FALSE),
(2, 1, 'VOLUNTARIO',  'Emile',      '(94) 90000-0002', 'emile@ong.org',  '$2b$10$bM7EK9yXolThqyemcCdv9eMTq1pwOR148I7/wo8BloypFmrrAVDre', FALSE),
(3, 1, 'VOLUNTARIO',  'Erika',      '(94) 90000-0003', 'erika@ong.org',  '$2b$10$bM7EK9yXolThqyemcCdv9eMTq1pwOR148I7/wo8BloypFmrrAVDre', FALSE);

SELECT * FROM usuario;



