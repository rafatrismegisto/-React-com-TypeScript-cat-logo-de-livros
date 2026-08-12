# 🔧 Guia Prático - Configuração de API

## Como Obter sua URL Única do crudcrud.com

### Passo 1: Acessar o Site
1. Acesse [https://crudcrud.com](https://crudcrud.com)
2. A página gerará automaticamente um **endpoint único** para você

### Passo 2: Copiar o Endpoint
O endpoint terá este formato:
```
https://crudcrud.com/api/abc123def456ghi789/livros
```

### Passo 3: Configurar na Aplicação
Abra o arquivo `src/config/api.ts` e substitua:

```typescript
// ❌ ANTES (não vai funcionar)
export const API_BASE_URL = 'https://crudcrud.com/api/YOUR_ENDPOINT/livros';

// ✅ DEPOIS (seu endpoint real)
export const API_BASE_URL = 'https://crudcrud.com/api/abc123def456ghi789/livros';
```

## Testando a API

### Opção 1: Usando o curl (Terminal/PowerShell)

**Listar livros:**
```bash
curl https://crudcrud.com/api/abc123def456ghi789/livros
```

**Adicionar livro:**
```bash
curl -X POST https://crudcrud.com/api/abc123def456ghi789/livros \
  -H "Content-Type: application/json" \
  -d '{"title":"1984","author":"George Orwell","status":"Não lido"}'
```

### Opção 2: Usando o Postman

1. Crie uma nova requisição GET
2. URL: `https://crudcrud.com/api/SEU_ENDPOINT/livros`
3. Clique em "Send"

## Estrutura de um Livro

Ao adicionar um livro, ele seguirá esta estrutura:

```json
{
  "_id": "507f1f77bcf86cd799439011",  // ID gerado automaticamente
  "title": "O Hobbit",
  "author": "J.R.R. Tolkien",
  "status": "Lido"
}
```

## Endpoints Disponíveis

### GET - Listar todos os livros
```
GET /livros
```

**Resposta de sucesso (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "title": "O Hobbit",
    "author": "J.R.R. Tolkien",
    "status": "Lido"
  }
]
```

### POST - Adicionar novo livro
```
POST /livros
Content-Type: application/json

{
  "title": "Clean Code",
  "author": "Robert Martin",
  "status": "Não lido"
}
```

**Resposta de sucesso (201):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Clean Code",
  "author": "Robert Martin",
  "status": "Não lido"
}
```

### PUT - Atualizar um livro
```
PUT /livros/{id}
Content-Type: application/json

{
  "status": "Lido"
}
```

**Resposta de sucesso (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "title": "Clean Code",
  "author": "Robert Martin",
  "status": "Lido"
}
```

### DELETE - Remover um livro
```
DELETE /livros/{id}
```

**Resposta de sucesso (200):**
```json
{}
```

## Exemplo Completo de Fluxo

### 1. Iniciar aplicação
```bash
npm install
npm run dev
```

### 2. Verificar API manualmente (opcional)
```bash
curl https://crudcrud.com/api/seu_endpoint/livros
```

### 3. Usar a aplicação
- Abrir http://localhost:3000
- Preencher formulário e clicar "Adicionar Livro"
- Ver livro aparecer na lista
- Clicar em "Remover" para deletar
- Clicar em "Marcar como lido" para atualizar status

## ⚠️ Importante

- **A URL é única**: Cada visita ao crudcrud.com gera uma URL diferente
- **Dados persistem**: Os dados adicionados ficam armazenados no crudcrud.com
- **Sem autenticação**: Qualquer pessoa com a URL pode acessar seus dados
- **Limite de requisições**: crudcrud.com pode ter limite de requisições para fins de demonstração

## Dicas de Desenvolvimento

### Debugar Requisições
Abra o DevTools do navegador (F12) → Aba "Network" para ver todas as requisições HTTP

### Verificar Erros
Abra o DevTools (F12) → Aba "Console" para ver mensagens de erro

### Limpar Dados
Se quiser começar do zero, gere um novo endpoint no crudcrud.com

## Exemplo de Uso na Aplicação

```typescript
// src/services/bookService.ts usa axios internamente

import { fetchBooks, addBook, deleteBook } from './services/bookService';

// Buscar livros
const books = await fetchBooks();
console.log(books); // Array de livros da API

// Adicionar livro
const newBook = await addBook({
  title: 'The Pragmatic Programmer',
  author: 'David Thomas, Andrew Hunt',
  status: 'Não lido'
});
console.log(newBook._id); // ID gerado pela API
```

---

**Dúvidas? Verifique o README.md ou consulte a documentação do crudcrud.com**
