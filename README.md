API REST de Alunos

API REST desenvolvida para gerenciar informações de alunos, utilizando Node.js, Express e MySQL. Nesta etapa, o banco de dados foi configurado utilizando Docker para permitir a persistência dos dados.

1. Descrição

O projeto consiste em uma API REST para realizar operações de cadastro, consulta, atualização e exclusão de alunos.

Inicialmente, os dados eram armazenados em um array em memória. Nesta etapa do projeto, foi configurado um banco de dados MySQL utilizando Docker, preparando a aplicação para trabalhar com dados persistentes.

2. Funcionalidades
Cadastro de alunos;
Consulta de alunos;
Consulta de aluno por ID;
Atualização de alunos;
Exclusão de alunos;
Banco de dados MySQL;
MySQL executado através do Docker;
Persistência dos dados utilizando Docker Volume.
3. Tecnologias Utilizadas
Node.js
Express
JavaScript
MySQL 8.4
Docker
Docker Compose
4. Estrutura do Projeto
api-rest/
│
├── src/
│   └── app.js
│
├── docker-compose.yml
├── server.js
├── package.json
├── package-lock.json
└── README.md
5. Pré-requisitos

Antes de executar o projeto, é necessário possuir instalado:

Node.js;
npm;
Git;
Docker;
Docker Compose.

7. Banco de Dados

O projeto utiliza um banco MySQL 8.4 executado através de um container Docker.

O Docker Compose configura:

Banco: api_rest
Usuário: api_user
Senha: api123
Porta: 3306

O banco possui a tabela alunos com os seguintes campos:

alunos
├── id
├── nome
└── curso

O campo id utiliza AUTO_INCREMENT e PRIMARY KEY.

8. Executando o Banco de Dados

Para iniciar o MySQL:

docker compose up -d

Para verificar se o container está funcionando:

docker ps

O container utilizado pelo projeto é:

mysql-api-rest
9. Endpoints da API

Os principais endpoints da API são:

Método	Endpoint	Descrição
GET	/lista	Lista todos os alunos
GET	/lista/:id	Busca um aluno pelo ID
POST	/lista	Cadastra um novo aluno
PUT	/lista/:id	Atualiza um aluno
DELETE	/lista/:id	Exclui um aluno
10. Exemplo de Cadastro
Requisição
POST /lista
Content-Type: application/json
{
  "nome": "Bruno",
  "curso": "ADS"
}
Resposta
{
  "id": 1,
  "nome": "Bruno",
  "curso": "ADS"
}
11. Banco de Dados com Docker

O projeto utiliza um Docker Volume para manter os dados do MySQL mesmo quando o container é removido.

Para parar e remover o container:

docker compose down

Os dados continuam armazenados no volume.

Para remover também os volumes e os dados:

docker compose down -v
12. Principais Comandos

Iniciar o projeto:

docker compose up -d

Ver containers em execução:

docker ps

Ver logs do MySQL:

docker compose logs mysql

Parar os containers:

docker compose stop

Iniciar novamente:

docker compose start

Remover os containers:

docker compose down
13. SQL

A tabela alunos utilizada pelo projeto pode ser criada com:

CREATE TABLE alunos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    curso VARCHAR(100) NOT NULL
);

Exemplo de inserção:

INSERT INTO alunos (nome, curso)
VALUES ('Bruno', 'ADS');

Consulta dos alunos:

SELECT * FROM alunos;
14. Extras — Programação Web 2

Nesta etapa foi implementada a utilização do Docker para executar o banco de dados MySQL.

Também foi configurado um Docker Volume, permitindo manter os dados mesmo após o container ser removido.

A estrutura preparada nesta etapa permite que, posteriormente, a API Node.js seja conectada diretamente ao banco MySQL.

15. Versionamento

As atividades são organizadas utilizando branches a partir da main.

Padrão utilizado:

branch_yyyymmdd

Exemplo:

branch_20260818

Após a conclusão da atividade, a branch deverá ser integrada novamente à main.

16. Autor

Nome: Ian Magalhães de Medeiros
Unidade Curricular: Programação Web 2
Instituição: Senac RJ

17. Uso Acadêmico

Projeto desenvolvido para fins acadêmicos na Unidade Curricular de Programação Web 2 — Senac RJ.



# API REST de Alunos

API REST desenvolvida para gerenciar informações de alunos, utilizando Node.js, Express e MySQL.

Nesta etapa do projeto, a aplicação foi organizada utilizando uma arquitetura em camadas, separando as responsabilidades entre Routes, Controllers e Repositories. O banco de dados MySQL continua sendo executado através do Docker, garantindo a persistência dos dados.

## 1. Descrição

O projeto consiste em uma API REST para realizar operações de cadastro, consulta, atualização e exclusão de alunos.

Nesta etapa do projeto, além da utilização do banco de dados MySQL, foi implementada uma separação de responsabilidades entre as camadas da aplicação:

```text
Route
  ↓
Controller
  ↓
Repository
  ↓
MySQL


# API REST de Alunos

## 1. Descrição

API REST desenvolvida para gerenciar informações de alunos, utilizando Node.js, Express e MySQL.

Nesta etapa, foi implementada a organização da aplicação em camadas, separando Routes, Controllers e Repositories, além da integração do CRUD com o banco de dados MySQL.

---

## 2. Funcionalidades

* Cadastro de alunos;
* Consulta de todos os alunos;
* Consulta de aluno por ID;
* Atualização de alunos;
* Exclusão de alunos;
* Persistência dos dados no MySQL;
* Consultas SQL parametrizadas;
* Retorno de status HTTP conforme o resultado da operação.

---

## 3. Tecnologias Utilizadas

* **Node.js**
* **Express**
* **JavaScript**
* **MySQL 8.4**
* **MySQL2**
* **Docker**
* **Docker Compose**

---

## 4. Arquitetura e Organização do Projeto

A aplicação foi organizada utilizando as camadas **Routes, Controllers e Repositories**.

```text
src/
├── controllers/
│   └── AlunoController.js
├── database/
│   └── pool.js
├── repositories/
│   └── AlunoRepository.js
├── routes/
│   └── alunos.routes.js
├── app.js
└── server.js
```

* `controllers/` — recebe as requisições HTTP e define as respostas;
* `routes/` — define os endpoints da API;
* `repositories/` — realiza as operações de persistência e consultas SQL;
* `database/` — configura a conexão com o banco de dados;
* `app.js` — configura a aplicação Express;
* `server.js` — inicia o servidor.

Nesta etapa não foi utilizada uma camada Service, pois o CRUD ainda não possui regras de negócio que justifiquem sua criação.

---

## 5. Pré-requisitos

Antes de executar o projeto, é necessário possuir instalado:

* Node.js;
* npm;
* Git;
* Docker;
* Docker Compose.

---

## 6. Instalação

Clone o repositório e acesse a pasta do projeto:

```bash
git clone <url-do-repositorio>
cd Express-BD-main
```

Instale as dependências:

```bash
npm install
```

---

## 7. Configuração das Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto.

Exemplo de configuração:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=api_user
DB_PASSWORD=api123
DB_NAME=api_rest
```

As informações devem corresponder à configuração utilizada no Docker Compose.

---

## 8. Execução do Projeto

Primeiro, inicie o banco de dados MySQL:

```bash
docker compose up -d
```

Depois, execute a API em ambiente de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

---

## 9. Endpoints da API

| Método   | Endpoint      | Descrição              |
| -------- | ------------- | ---------------------- |
| `GET`    | `/alunos`     | Lista todos os alunos  |
| `GET`    | `/alunos/:id` | Busca um aluno pelo ID |
| `POST`   | `/alunos`     | Cadastra um novo aluno |
| `PUT`    | `/alunos/:id` | Atualiza um aluno      |
| `DELETE` | `/alunos/:id` | Exclui um aluno        |

---

## 10. Exemplos de Requisição e Resposta

### Cadastro de aluno

```http
POST /alunos
Content-Type: application/json
```

```json
{
  "nome": "Pedro",
  "curso": "ADS"
}
```

Resposta:

```json
{
  "id": 1,
  "nome": "Pedro",
  "curso": "ADS"
}
```

Status:

```text
201 Created
```

### Consulta por ID

```http
GET /alunos/1
```

Resposta:

```json
{
  "id": 1,
  "nome": "Pedro",
  "curso": "ADS"
}
```

### Atualização

```http
PUT /alunos/1
Content-Type: application/json
```

```json
{
  "nome": "Pedro Silva",
  "curso": "Sistemas de Informação"
}
```

### Exclusão

```http
DELETE /alunos/1
```

Status:

```text
204 No Content
```

---

## 11. Tratamento de Erros

Quando um aluno não é encontrado, a API retorna:

```json
{
  "mensagem": "Aluno não encontrado"
}
```

Status:

```text
404 Not Found
```

Principais códigos utilizados:

* `200` — operação realizada com sucesso;
* `201` — recurso criado;
* `204` — recurso removido sem conteúdo na resposta;
* `404` — aluno não encontrado.

---

## 12. Modelo de Dados

A API utiliza a tabela `alunos` no banco de dados MySQL.

```text
alunos
├── id
├── nome
└── curso
```

O campo `id` utiliza `AUTO_INCREMENT` e `PRIMARY KEY`.

O banco é executado através do Docker e utiliza um Docker Volume para persistência dos dados.

---

## 13. Regras de Implementação

* O `id` dos alunos é gerado automaticamente pelo banco;
* As operações de banco são realizadas através do Repository;
* As consultas SQL utilizam parâmetros para os valores recebidos pela API;
* O Controller é responsável pelos status e respostas HTTP;
* O Repository não possui acesso a `req` ou `res`;
* As rotas são responsáveis apenas pelo direcionamento das requisições para os Controllers.

---

## 14. Docker

O MySQL é executado através do Docker Compose com as seguintes configurações:

```text
Banco: api_rest
Usuário: api_user
Senha: api123
Porta: 3306
Container: mysql-api-rest
```

Para iniciar:

```bash
docker compose up -d
```

Para verificar o container:

```bash
docker ps
```

Para parar os containers:

```bash
docker compose down
```

Os dados permanecem armazenados no Docker Volume enquanto o volume não for removido.

---

## 15. Versionamento

As atividades são organizadas utilizando branches a partir da `main`.

Padrão utilizado:

```text
branch_yyyymmdd
```

Exemplo:

```text
branch_20260818
```

Após a conclusão da atividade, a branch deverá ser integrada novamente à `main`.

---

## 16. Autor

**Nome:** Ian Magalhães de Medeiros

**Unidade Curricular:** Programação Web 2

**Instituição:** Senac RJ

---

## 17. Uso Acadêmico

Projeto desenvolvido para fins acadêmicos na Unidade Curricular de Programação Web 2 — Senac RJ.
