## API de Descarte Responsável – NestJS + MongoDB

Uma API RESTful desenvolvida em NestJS, utilizando MongoDB Atlas, para registrar e consultar dados sobre pontos de descarte e descartes realizados por usuários.
Projeto desenvolvido como parte da atividade extensionista da disciplina de Web Mobile da Universidade Presbiteriana Mackenzie, alinhado ao ODS 12 da ONU – Consumo e Produção Responsáveis.

## Objetivo

A API permite:

- Cadastro de pontos de descarte com informações completas

- Registro de descartes realizados pelos usuários

- Consulta histórica com filtros dinâmicos

- Dashboard estatístico completo através da rota /relatorio

O sistema auxilia na conscientização ambiental, promovendo o uso responsável dos espaços públicos e incentivando o descarte correto de resíduos.

## Stack utilizada

**Back-end:**  TypeScript, Node.js, NestJS, MongoDB Atlas e Mongoose

## Instalação e Execução

Clonar o repositório

```bash
git clone https://github.com/PedroMarcusso09/api-descarte-responsavel
cd api-descarte-responsavel
```

Instalar dependências
```bash
npm install
```

Criar arquivo .env
```bash
MONGO_URL=sua_string_do_mongo_aqui
```

Iniciar o servidor
```bash
npm run start:dev
```
