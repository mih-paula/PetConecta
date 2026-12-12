DROP DATABASE IF EXISTS petconecta;
CREATE DATABASE petconecta;

-- algumas alterações foram feita para o hibernate do spring boot validar o banco 


USE petconecta;

CREATE TABLE endereco(
id_endereco BIGINT PRIMARY KEY AUTO_INCREMENT,
uf VARCHAR(2) NOT NULL,
cidade  VARCHAR(100) NOT NULL,
bairro VARCHAR(100) NOT NULL,
rua VARCHAR(150) NOT NULL,
numero_casa BIGINT
);  

CREATE TABLE adotante(
id_adotante BIGINT PRIMARY KEY AUTO_INCREMENT, 
nome_completo VARCHAR(100) NOT NULL, 
telefone VARCHAR(20) NOT NULL, 
id_endereco BIGINT NOT NULL UNIQUE, FOREIGN KEY (id_endereco) REFERENCES endereco (id_endereco)
); 


CREATE TABLE usuario(
id BIGINT PRIMARY KEY AUTO_INCREMENT,
papel ENUM('VOLUNTARIO','COORDENADOR') NOT NULL DEFAULT 'VOLUNTARIO',
nome VARCHAR(150) NOT NULL,
telefone VARCHAR(20) NOT NULL,
email VARCHAR(150) NOT NULL UNIQUE,
senha VARCHAR(255) NOT NULL,
ativo BOOLEAN NOT NULL DEFAULT TRUE,
data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP 
);


CREATE TABLE tb_animais(
id BIGINT PRIMARY KEY AUTO_INCREMENT,
nome VARCHAR(100) NOT NULL,
tipo VARCHAR(20) NOT NULL,
raca_especie VARCHAR(100),
sexo BOOLEAN NOT NULL,                                   
idade INT NOT NULL,
peso FLOAT NOT NULL,
status_arquivamento BOOLEAN NOT NULL DEFAULT b'0',        
disponivel_adocao BOOLEAN NOT NULL DEFAULT b'1',
data_chegada DATE,
adicionado_por_id BIGINT NOT NULL, FOREIGN KEY (adicionado_por_id) REFERENCES usuario(id),
editado_por_id BIGINT NULL, FOREIGN KEY (editado_por_id) REFERENCES usuario(id),
ultima_edicao DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
CONSTRAINT ck_animal_tipo CHECK (tipo IN ('CANINO','FELINO','AVE'))
);


CREATE TABLE prontuario(
id_prontuario BIGINT PRIMARY KEY AUTO_INCREMENT,
id_animal BIGINT NOT NULL UNIQUE, FOREIGN KEY (id_animal) REFERENCES tb_animais(id),
estado_saude TINYINT NOT NULL DEFAULT 1,              
situacao_castrado TINYINT NOT NULL DEFAULT 2,         
CONSTRAINT ck_estado_saude CHECK (estado_saude BETWEEN 0 AND 3),
CONSTRAINT ck_situacao_castrado CHECK (situacao_castrado BETWEEN 0 AND 2)
);

CREATE TABLE historico(
id_historico BIGINT PRIMARY KEY AUTO_INCREMENT,
tipo ENUM('CONSULTA','EXAME','ACIDENTE','ATUALIZACAO_SAUDE') NOT NULL,
descricao VARCHAR(1000),
data DATE NOT NULL,
id_animal BIGINT NOT NULL, FOREIGN KEY (id_animal) REFERENCES tb_animais(id) ON DELETE CASCADE,
id_prontuario BIGINT NULL, FOREIGN KEY (id_prontuario) REFERENCES prontuario(id_prontuario) ON DELETE CASCADE,
adicionado_por_id BIGINT NOT NULL, FOREIGN KEY (adicionado_por_id) REFERENCES usuario(id)
);

CREATE TABLE vacina(
id_vacina BIGINT PRIMARY KEY AUTO_INCREMENT,
id_prontuario BIGINT NOT NULL, FOREIGN KEY (id_prontuario) REFERENCES prontuario(id_prontuario),
vacina VARCHAR(100) NOT NULL,
data_vacina DATE
);

CREATE TABLE arquivamento(
id_arquivamento BIGINT PRIMARY KEY AUTO_INCREMENT,
data_arquivamento DATE NOT NULL,
tipo BOOLEAN NOT NULL COMMENT 'TRUE = ADOCAO, FALSE = OBITO',
arquivado_por BIGINT NOT NULL, FOREIGN KEY (arquivado_por) REFERENCES usuario(id),
id_animal BIGINT NOT NULL UNIQUE, FOREIGN KEY (id_animal) REFERENCES tb_animais(id)
);

CREATE TABLE arquivamento_adocao(
id_arquivamento BIGINT PRIMARY KEY, FOREIGN KEY (id_arquivamento) REFERENCES arquivamento(id_arquivamento),
data_adocao DATE NOT NULL,
id_adotante BIGINT NOT NULL, FOREIGN KEY (id_adotante) REFERENCES adotante(id_adotante)
);

CREATE TABLE arquivamento_obito(
id_arquivamento BIGINT PRIMARY KEY, FOREIGN KEY (id_arquivamento) REFERENCES arquivamento(id_arquivamento),
causa_morte VARCHAR(255) NOT NULL,
data_obito DATE NOT NULL
);

INSERT INTO endereco (id_endereco, uf, cidade, bairro, rua, numero_casa) VALUES
(1, 'PA', 'Marabá', 'Nova Marabá', 'Folha 31', 100),
(2, 'PA', 'Marabá', 'Cidade Nova', 'Rua das Flores', 123);

SELECT * FROM endereco;



INSERT INTO usuario (id, papel, nome, telefone, email, senha) VALUES
(1, 'COORDENADOR', 'Marcela', '(94) 90000-0001', 'marcela@ong.org', '$2a$10$i8ZatadDfHhsrwjv0GJFw.eunVmyG6shLVKidzEFChTuatfQozD.C'),
(2, 'VOLUNTARIO',  'Emile',   '(94) 90000-0002', 'emile@ong.org',   '$2a$10$i8ZatadDfHhsrwjv0GJFw.eunVmyG6shLVKidzEFChTuatfQozD.C'),
(3, 'VOLUNTARIO',  'Erika',   '(94) 90000-0003', 'erika@ong.org',   '$2a$10$i8ZatadDfHhsrwjv0GJFw.eunVmyG6shLVKidzEFChTuatfQozD.C');

SELECT * FROM usuario;


