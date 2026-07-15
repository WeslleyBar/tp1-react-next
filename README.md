# React TP1 - WA Loja

Projeto único contendo as práticas das aulas 01 e 02: Next.js com App Router, TypeScript, Bootstrap, componentes reutilizáveis, props, mocks e useState.

## Requisitos

- Node.js 22.13.1 ou compatível
- npm 10.9.2 ou compatível

## Como executar

```bash
npm install
npm run dev
```

Abra:

- http://localhost:3000
- http://localhost:3000/cart

## Teste de produção

```bash
npm run build
npm start
```

## Funcionalidades

- Navbar compartilhada no layout raiz.
- Página `/` com produtos vindos de mock e componentes tipados.
- Botão de adicionar atualiza quantidade e valor do resumo por `useState`.
- Página `/cart` com itens vindos de mock.
- Botão remover exclui o item e recalcula o resumo.
- Imagens remotas configuradas no `next.config.ts`.
