```markdown
# Frontend — Cantinho Doces da Cris (React + Vite)

Aplicação web desenvolvida em **ReactJS** com **Vite** para o cardápio digital, carrinho de compras em 3 etapas, confirmação de pedido com envio via WhatsApp, consulta de status de pedido e área administrativa.

---

## ⚠️ Execução Simultânea Obrigatória (Frontend + Backend)

Para o sistema funcionar de ponta a ponta, **o frontend e o backend precisam rodar simultaneamente**, cada um em seu próprio terminal aberto:
- **Frontend (este projeto):** roda a interface web (geralmente em `http://localhost:5173`).
- **Backend (API Flask + SQLite3):** roda o servidor em `http://127.0.0.1:5000` e realiza a persistência real no banco de dados.

Manter apenas o frontend rodando permite visualizar a interface, mas o login administrativo, o gerenciamento de produtos e a gravação de pedidos dependem do backend ativo em outro terminal.

---

## Pré-requisitos

- **Node.js** e **npm** instalados na máquina.
- **Backend Flask** configurado e pronto para execução em outro terminal.

---

## Bibliotecas e Recursos Utilizados

- **`react` e `react-dom`:** biblioteca principal para construção da interface por componentes, controle de estado e renderização.
- **`vite`:** ferramenta de build e servidor de desenvolvimento rápido (`npm run dev`).
- **CSS próprio (`.css` por componente):** estilização personalizada para vitrine, modais, carrinho, confirmação de pedido e painel administrativo.
- **Serviço de API (`src/services/api.js`):** centraliza as requisições HTTP para o backend Flask utilizando a variável de ambiente `VITE_API_URL`.
- **Dados relacionais simulados (`src/data/bancoSimulado.js`):** estrutura relacional simulada em `.js` para apoio acadêmico e consultas.

---

## Instalação do Frontend

1. Abra um terminal na pasta do frontend.
2. Instale as dependências do Node.js:

```bash
npm install