# PetConecta

## Sobre o projeto

O **PetConecta** é um sistema web para a gestão do dia a dia de uma ONG de proteção animal. A ideia é centralizar as informações dos animais acolhidos e o trabalho dos voluntários em um único lugar, substituindo controles manuais (papel/planilhas) por uma aplicação simples de usar.

Na prática, a equipe da ONG consegue:

- **Cadastrar e acompanhar animais** — dados básicos (espécie, raça, sexo, idade, peso e data de chegada) e situação (ativo/arquivado, disponível ou não para adoção).
- **Manter o prontuário de saúde** — estado de saúde, situação de castração e registro de vacinas.
- **Registrar o histórico** — consultas, exames, acidentes e atualizações de saúde de cada animal.
- **Arquivar animais** quando saem do abrigo, seja por **adoção** (com os dados do adotante) ou por **óbito**, com a opção de desarquivar em caso de engano.
- **Gerenciar usuários e perfis** — **COORDENADOR** (administra voluntários e arquivamentos) e **VOLUNTÁRIO** (operação do dia a dia com os animais).

O projeto foi desenvolvido como trabalho acadêmico, com backend e frontend integrados e empacotados em Docker para rodar em qualquer computador.

## Tecnologias
- **Backend:** Java 21 + Spring Boot 4, Spring Security (HTTP Basic), Spring Data JPA/Hibernate e MySQL 8.
- **Frontend:** React 19 + Vite + Tailwind CSS + React Router.
- **Infraestrutura:** Docker + Docker Compose (o frontend é compilado e servido pelo próprio backend).

## Como executar
Pré-requisito: Docker e Docker Compose instalados.

```bash
docker compose up --build
```

Depois acesse <http://localhost:8080>.

O Compose sobe dois serviços:
- `app` — backend Spring Boot (porta 8080) com o frontend embutido.
- `mysql` — MySQL 8.4, com o banco `petconecta` criado e populado a partir de `database/script bd.sql`.

Comandos úteis:
- Parar a aplicação: `docker compose down`
- Recriar o banco do zero: `docker compose down -v` e subir novamente.

## Acesso (usuários do seed)
| E-mail | Papel |
| --- | --- |
| marcela@ong.org | COORDENADOR |
| emile@ong.org | VOLUNTARIO |
| erika@ong.org | VOLUNTARIO |

Senha: `senha1234` (mesma para todos — dados de demonstração).

As credenciais do MySQL ficam no arquivo `.env` (demo: usuário `root`, senha `root`).

## Estrutura do repositório
- `backend/` — API REST Spring Boot.
- `frontend/` — SPA React.
- `database/script bd.sql` — schema e dados iniciais, executado pelo MySQL na primeira subida.
- `Dockerfile` e `docker-compose.yml` — empacotamento e orquestração.

## Desenvolvimento
- **Backend:** `cd backend && bash mvnw spring-boot:run` (requer MySQL em `localhost:3306`).
- **Frontend:** `cd frontend && npm install && npm run dev` (Vite na porta 5173; consome a API em `VITE_API_URL`, padrão `http://localhost:8080`).

## Observações
- Não rode o backend local (`cd backend && bash mvnw spring-boot:run`) ao mesmo tempo que o Docker: os dois usam a porta **8080** e vão conflitar.
- O schema é validado pelo Hibernate (`ddl-auto=validate`); o banco é criado pelo script SQL, não pelo Hibernate.
- A autenticação usa HTTP Basic de forma provisória (JWT planejado para futuras versões)
