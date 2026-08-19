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
6. Instalação

Clone o repositório:

git clone https://github.com/seu-usuario/seu-projeto.git

Entre na pasta:

cd seu-projeto

Instale as dependências:

npm install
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