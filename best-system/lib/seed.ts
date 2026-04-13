import { ERPData } from './types';

export const seedData: ERPData = {
  users: [
    { id: 'u1', name: 'Felipe Sevilha', email: 'felipe@graficadesevilha.com.br', password: '123456', role: 'admin', active: true },
    { id: 'u2', name: 'Wanessa Castro', email: 'wanessa@graficadesevilha.com.br', password: '123456', role: 'admin', active: true },
    { id: 'u3', name: 'Robson Moreno', email: 'robson@graficadesevilha.com.br', password: '123456', role: 'vendedor', active: true }
  ],
  clientes: [
    { id: 'c1', razaoSocial: 'Construtora Horizonte Ltda', cnpj: '12.345.678/0001-90', inscricaoEstadual: '123.456.789.000', cep: '01310-200', endereco: 'Av. Paulista', numero: '1500', contato: 'Roberto Alves', telefone: '(11) 3456-7890', email: 'roberto@horizonte.com.br', setor: 'Compras', ativo: true, createdAt: '2026-04-01' },
    { id: 'c2', razaoSocial: 'Bella Vista Restaurante Ltda', cnpj: '77.888.999/0001-11', inscricaoEstadual: '778.889.990.000', cep: '04500-000', endereco: 'Rua do Sabor', numero: '22', contato: 'Luigi Ferrari', telefone: '(11) 9988-7766', email: 'contato@bellavista.com.br', setor: 'Proprietário', ativo: true, createdAt: '2026-04-04' }
  ],
  orcamentos: [
    { id: 'o1', numero: 'ORC-2026-001', clienteId: 'c1', clienteNome: 'Construtora Horizonte Ltda', descricao: 'Catálogo A4 24 páginas', quantidade: 500, valor: 4200, status: 'Aprovado', validade: '2026-04-20', createdAt: '2026-04-08' },
    { id: 'o2', numero: 'ORC-2026-002', clienteId: 'c2', clienteNome: 'Bella Vista Restaurante Ltda', descricao: 'Cardápio couchê 300g', quantidade: 200, valor: 1600, status: 'Aguardando', validade: '2026-04-22', createdAt: '2026-04-10' }
  ],
  pedidos: [
    { id: 'p1', numero: 'PED-2026-001', clienteId: 'c1', clienteNome: 'Construtora Horizonte Ltda', orcamentoId: 'o1', orcamentoNumero: 'ORC-2026-001', descricao: 'Catálogo A4 24 páginas', quantidade: 500, valor: 4200, status: 'Produção', prazo: '2026-04-18', createdAt: '2026-04-11' },
    { id: 'p2', numero: 'PED-2026-002', clienteId: 'c2', clienteNome: 'Bella Vista Restaurante Ltda', descricao: 'Cardápio couchê 300g', quantidade: 200, valor: 1600, status: 'Aguardando', prazo: '2026-04-19', createdAt: '2026-04-12' }
  ],
  metas: [
    { id: 'm1', titulo: 'Meta de faturamento geral', responsavel: 'Diretoria', periodo: '3 meses', valorMeta: 120000, valorAtual: 87450, descricao: 'Elevar faturamento do trimestre atual.' },
    { id: 'm2', titulo: 'Meta comercial Felipe', responsavel: 'Felipe Sevilha', periodo: '6 meses', valorMeta: 220000, valorAtual: 95000, descricao: 'Aumentar vendas consultivas e ticket médio.' },
    { id: 'm3', titulo: 'Meta expansão carteira', responsavel: 'Wanessa Castro', periodo: '1 ano', valorMeta: 480000, valorAtual: 162000, descricao: 'Expandir base ativa de clientes B2B.' }
  ],
  financeiro: [
    { id: 'f1', tipo: 'receber', descricao: 'Pedido PED-2026-001', categoria: 'Pedidos', valor: 4200, vencimento: '2026-04-18', status: 'Pendente' },
    { id: 'f2', tipo: 'receber', descricao: 'Pedido PED-2026-002', categoria: 'Pedidos', valor: 1600, vencimento: '2026-04-19', status: 'Pendente' },
    { id: 'f3', tipo: 'pagar', descricao: 'Compra de papel couché', categoria: 'Matéria-prima', valor: 1850, vencimento: '2026-04-16', status: 'Pendente' },
    { id: 'f4', tipo: 'pagar', descricao: 'Fornecedor de tinta', categoria: 'Suprimentos', valor: 980, vencimento: '2026-04-21', status: 'Pendente' }
  ]
};
