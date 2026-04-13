export type UserRole = 'admin' | 'vendedor';

export interface AppUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  active: boolean;
}

export interface Cliente {
  id: string;
  razaoSocial: string;
  cnpj: string;
  inscricaoEstadual: string;
  cep: string;
  endereco: string;
  numero: string;
  contato: string;
  telefone: string;
  email: string;
  setor: string;
  ativo: boolean;
  createdAt: string;
}

export interface Orcamento {
  id: string;
  numero: string;
  clienteId: string;
  clienteNome: string;
  descricao: string;
  quantidade: number;
  valor: number;
  status: 'Aguardando' | 'Aprovado' | 'Recusado' | 'Convertido';
  validade: string;
  createdAt: string;
}

export interface Pedido {
  id: string;
  numero: string;
  clienteId: string;
  clienteNome: string;
  orcamentoId?: string;
  orcamentoNumero?: string;
  descricao: string;
  quantidade: number;
  valor: number;
  status: 'Aguardando' | 'Em andamento' | 'Produção' | 'Acabamento' | 'Pronto' | 'Entregue' | 'Atrasado';
  prazo: string;
  createdAt: string;
}

export interface MetaItem {
  id: string;
  titulo: string;
  responsavel: string;
  periodo: '3 meses' | '6 meses' | '1 ano';
  valorMeta: number;
  valorAtual: number;
  descricao: string;
}

export interface ContaFinanceira {
  id: string;
  tipo: 'receber' | 'pagar';
  descricao: string;
  categoria: string;
  valor: number;
  vencimento: string;
  status: 'Pendente' | 'Pago' | 'Recebido' | 'Vencido';
}

export interface ERPData {
  users: AppUser[];
  clientes: Cliente[];
  orcamentos: Orcamento[];
  pedidos: Pedido[];
  metas: MetaItem[];
  financeiro: ContaFinanceira[];
}
