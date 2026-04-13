# Gráfica D'Sevilha ERP — Base local-first

Esta entrega foi pensada para o seu fluxo atual: **organizar tudo localmente primeiro** e só depois integrar com Supabase/Vercel.

## O que já está pronto

- Login local com usuários demo
- Dashboard executivo
- Cadastro de clientes
- Orçamentos com numeração automática
- Pedidos com:
  - botão Novo pedido funcionando
  - busca por número de orçamento
  - ações de editar, excluir e PDF via impressão do navegador
  - status operacionais
- Financeiro com visão consolidada
- Metas 100% editáveis
- Espelho de metas no Financeiro em modo somente leitura
- Persistência em `localStorage`

## Estrutura

- `app/` → páginas e rotas
- `components/` → layout e modal
- `lib/types.ts` → tipos do sistema
- `lib/seed.ts` → dados iniciais
- `lib/app-context.tsx` → estado global local-first
- `lib/utils.ts` → utilitários

## Rotas

- `/login`
- `/dashboard`
- `/clientes`
- `/orcamentos`
- `/pedidos`
- `/financeiro`
- `/metas`

## Como rodar

```bash
npm install
npm run dev
```

## Próxima etapa recomendada

1. Validar layout e fluxo de cada módulo localmente.
2. Ajustar campos, permissões e regras comerciais.
3. Só depois integrar com Supabase:
   - autenticação real
   - banco relacional
   - upload de arquivos
   - geração real de PDF
   - multiusuário online
