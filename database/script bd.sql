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
telefone VARCHAR(20),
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
(1, 'PA', 'Maraba', 'Nova Maraba', 'Folha 30', 100),
(2, 'PA', 'Parauapebas', 'Bairro Velho', 'Rua das Flores', 123);

SELECT * FROM endereco;



INSERT INTO usuario (id, papel, nome, telefone, email, senha) VALUES
(1, 'COORDENADOR', 'Marcela', '(94) 90000-0001', 'marcela@ong.org', '$2a$10$i8ZatadDfHhsrwjv0GJFw.eunVmyG6shLVKidzEFChTuatfQozD.C'),
(2, 'VOLUNTARIO',  'Emile',   '(94) 90000-0002', 'emile@ong.org',   '$2a$10$i8ZatadDfHhsrwjv0GJFw.eunVmyG6shLVKidzEFChTuatfQozD.C'),
(3, 'VOLUNTARIO',  'Erika',   '(94) 90000-0003', 'erika@ong.org',   '$2a$10$i8ZatadDfHhsrwjv0GJFw.eunVmyG6shLVKidzEFChTuatfQozD.C');

SELECT * FROM usuario;


-- Dados de exemplo para demonstrar os JOINs

INSERT INTO tb_animais (id, nome, tipo, raca_especie, sexo, idade, peso, status_arquivamento, disponivel_adocao, data_chegada, adicionado_por_id, editado_por_id) VALUES
(1, 'Rex',  'CANINO', 'Vira-lata', 0, 3, 12.5, FALSE, TRUE,  '2025-11-01', 1, NULL),
(2, 'Mimi', 'FELINO', 'Persa',    1, 2, 4.2,  FALSE, TRUE,  '2025-12-10', 2, NULL),
(3, 'Luna', 'CANINO', 'Poodle',    1, 5, 8.0,  TRUE,  FALSE, '2025-09-20', 1, 1),
(4, 'Kiko', 'AVE',    'Calopsita', 0, 1, 0.1,  FALSE, TRUE,  '2026-01-15', 3, NULL);

INSERT INTO prontuario (id_prontuario, id_animal, estado_saude, situacao_castrado) VALUES
(1, 1, 1, 0),
(2, 2, 2, 1),
(3, 4, 1, 2);

INSERT INTO vacina (id_vacina, id_prontuario, vacina, data_vacina) VALUES
(1, 1, 'V8', '2025-11-05'),
(2, 1, 'antirrabica', '2025-12-01'),
(3, 2, 'V3', '2026-01-10');

INSERT INTO historico (id_historico, tipo, descricao, data, id_animal, id_prontuario, adicionado_por_id) VALUES
(1, 'CONSULTA', 'Check-up inicial', '2025-11-02', 1, 1, 1),
(2, 'EXAME', 'Exame de sangue', '2025-11-20', 1, 1, 2),
(3, 'ATUALIZACAO_SAUDE', 'Vermifugação', '2026-01-12', 2, 2, 1),
(4, 'ACIDENTE', 'Torção na pata', '2026-02-20', 3, NULL, 3),
(5, 'CONSULTA', 'Retorno pós-adoção', '2026-03-15', 3, NULL, 1);

INSERT INTO adotante (id_adotante, nome_completo, telefone, id_endereco) VALUES
(1, 'Jorge Silva', '(94) 98888-1111', 1),
(2, 'Ana Souza',  '(94) 98888-2222', 2);

INSERT INTO arquivamento (id_arquivamento, data_arquivamento, tipo, arquivado_por, id_animal) VALUES
(1, '2026-03-10', TRUE, 1, 3);

INSERT INTO arquivamento_adocao (id_arquivamento, data_adocao, id_adotante) VALUES
(1, '2026-03-10', 1);


-- Demonstração dos JOINs

-- 1) NATURAL JOIN: adotante e endereco
--    (a unica coluna de mesmo nome e id_endereco, entao o join sai por ela)
SELECT nome_completo, cidade, uf
FROM adotante
NATURAL JOIN endereco;

-- 2) INNER JOIN: animal e quem cadastrou
SELECT a.nome AS animal, u.nome AS cadastrado_por
FROM tb_animais a
INNER JOIN usuario u ON u.id = a.adicionado_por_id;

-- 3) LEFT JOIN: todos os animais, mesmo os que nao tem prontuario
SELECT a.nome AS animal, p.estado_saude
FROM tb_animais a
LEFT JOIN prontuario p ON p.id_animal = a.id;

-- 4) RIGHT JOIN: mesmo resultado, escrito pelo outro lado
SELECT a.nome AS animal, p.estado_saude
FROM prontuario p
RIGHT JOIN tb_animais a ON p.id_animal = a.id;

-- 5) FULL OUTER JOIN
--    historico.id_prontuario e nulo, entao os dois lados podem ter linhas sem par
SELECT h.id_historico, p.id_prontuario
FROM historico h
LEFT JOIN prontuario p ON p.id_prontuario = h.id_prontuario
UNION
SELECT h.id_historico, p.id_prontuario
FROM historico h
RIGHT JOIN prontuario p ON p.id_prontuario = h.id_prontuario;




