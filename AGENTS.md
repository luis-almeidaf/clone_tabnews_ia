# Diretrizes do Projeto (AGENTS.md)

Instruções e diretrizes gerais para agentes de IA atuando neste repositório.

---

## 🛠️ Stack Tecnológica

- **Framework:** Next.js (App Router)
- **UI:** React
- **Estilização:** CSS nativo via `globals.css` com suporte a variáveis de tema

---

## 🚀 Comandos Principais

- `npm run dev`: Inicia o servidor de desenvolvimento local.
- `npm run build`: Executa a compilação e validação do build de produção.
- `npm run start`: Inicia o servidor em modo de produção.

---

## 📋 Boas Práticas e Padrões de Desenvolvimento

1. **Estrutura Next.js (App Router):**
   - Mantenha componentes, páginas e rotas organizados dentro do diretório `app/`.
   - Adote Server Components por padrão; utilize a diretiva `'use client'` apenas quando for estritamente necessário (como hooks de estado, efeitos e eventos no cliente).
2. **Estilização e Responsividade:**
   - Aproveite as variáveis de tema existentes em `globals.css` para manter harmonia visual.
   - Garanta compatibilidade com diferentes resoluções (design responsivo).
3. **Testes E2E de Rotas:**
   - Toda rota da aplicação (páginas e endpoints de API) deve possuir um teste E2E em `tests/` que acesse o servidor Next.js real e o banco de dados real (sem mocks).
4. **Qualidade e Dependências:**
   - Evite adicionar novas dependências sem necessidade clara.
   - Antes de concluir modificações relevantes no código, valide se a aplicação compila corretamente (`npm run build`).
   - Mantenha o código limpo, modular e de fácil manutenção.
