# Vickju Confecções — Loja Online

## 📁 Estrutura do projeto

```
vickju-loja/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    └── App.jsx   ← LOJA COMPLETA (edite aqui)
```

---

## ⚙️ Configurações rápidas (no arquivo src/App.jsx)

```js
// Linha 3 e 4 — altere antes de publicar:
const STORE_EMAIL = "seu@email.com";   // e-mail que recebe os pedidos
const ADMIN_PASS  = "vickju";          // senha do painel admin
```

---

## 🧪 OPÇÃO 1 — Testar AGORA sem instalar nada (StackBlitz)

1. Acesse: https://stackblitz.com/fork/react-vite
2. No painel esquerdo, substitua o conteúdo de `src/App.jsx` pelo arquivo `src/App.jsx` deste projeto
3. A loja abre automaticamente no lado direito ✅

---

## 💻 OPÇÃO 2 — Testar no seu computador

### Pré-requisito: instalar Node.js
- Acesse: https://nodejs.org
- Baixe a versão **LTS** e instale (Next → Next → Finish)

### Passos:
```bash
# 1. Abra o terminal (cmd no Windows) na pasta do projeto
cd vickju-loja

# 2. Instale as dependências (só na primeira vez)
npm install

# 3. Inicie o servidor local
npm run dev
```

4. Abra o navegador em: **http://localhost:5173**

---

## 🌐 OPÇÃO 3 — Hospedar de graça na internet (Vercel)

### Passo 1 — Criar conta no GitHub (gratuito)
1. Acesse: https://github.com
2. Clique em "Sign up" e crie sua conta

### Passo 2 — Enviar o projeto para o GitHub
1. Acesse: https://github.com/new
2. Dê o nome: `vickju-loja`
3. Clique em "Create repository"
4. Siga as instruções para fazer upload dos arquivos
   (pode usar o botão "uploading an existing file")

### Passo 3 — Publicar na Vercel
1. Acesse: https://vercel.com
2. Clique em "Sign up" → "Continue with GitHub"
3. Clique em "Add New Project"
4. Selecione o repositório `vickju-loja`
5. Clique em **Deploy** — pronto! 🚀

Sua loja ficará disponível em um endereço como:
`https://vickju-loja.vercel.app`

---

## 🔐 Como acessar o Painel Admin

- Role até o rodapé e clique em **⚙️ Admin**
- Senha padrão: `vickju`

No painel você pode:
- Cadastrar / editar / excluir produtos
- Adicionar foto via URL
- Ativar ou desativar produtos da vitrine

---

## 📸 Como adicionar fotos dos produtos

1. Tire foto da peça com o celular
2. Envie para o **Google Fotos**
3. Abra a foto → clique nos 3 pontinhos → "Compartilhar" → "Criar link"
4. Cole o link no campo "URL da foto" ao cadastrar/editar o produto

---

## 📧 Formato do e-mail recebido

O pedido chega formatado como romaneio:

```
════════════════════════════════════
   VICKJU INDÚSTRIA DE CONFECÇÕES
          PEDIDO DE VENDA
════════════════════════════════════
DADOS DO CLIENTE
Nome: UNIVERSO MODA KIDS
CNPJ: 41.416.337/0001-61
...

ITENS DO PEDIDO
REF    PRODUTO          1   2   4   QTDE  PREÇO    TOTAL
1610   Conj. Fem...   251 244       495  R$15,10  R$7.474,50
════════════════════════════════════
TOTAL: R$ 7.474,50
```
