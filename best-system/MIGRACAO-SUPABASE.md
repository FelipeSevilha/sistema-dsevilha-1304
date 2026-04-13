# Próxima fase: integração Supabase

Quando você quiser colocar online, a migração mais limpa é esta:

## Tabelas sugeridas

- user_profiles
- clientes
- orcamentos
- pedidos
- metas
- contas_financeiras

## Ordem ideal

1. Login/autenticação
2. Clientes
3. Orçamentos
4. Pedidos
5. Financeiro
6. Metas

## Observação

A base atual foi montada para facilitar exatamente essa troca: o estado está centralizado no `app-context`, então a troca de `localStorage` por Supabase fica mais previsível e menos bagunçada.
