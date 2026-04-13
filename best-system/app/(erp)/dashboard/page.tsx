'use client';


import { AppShell } from '@/components/layout/AppShell';
import { useApp } from '@/lib/app-context';
import { currency, shortDate } from '@/lib/utils';

export default function DashboardPage() {
  const { data } = useApp();
  const totalClientes = data.clientes.length;
  const totalOrcamentos = data.orcamentos.length;
  const totalPedidos = data.pedidos.length;
  const pedidosAtrasados = data.pedidos.filter((item) => item.status === 'Atrasado').length;
  const faturamento = data.pedidos.reduce((sum, item) => sum + item.valor, 0);
  const receber = data.financeiro.filter((item) => item.tipo === 'receber').reduce((sum, item) => sum + item.valor, 0);
  const pagar = data.financeiro.filter((item) => item.tipo === 'pagar').reduce((sum, item) => sum + item.valor, 0);

  return (
    <AppShell title="Dashboard" subtitle="Visão geral da operação comercial e financeira.">
      <div className="grid cards">
        <div className="card"><h3>Clientes ativos</h3><p className="metric">{totalClientes}</p></div>
        <div className="card"><h3>Orçamentos</h3><p className="metric">{totalOrcamentos}</p></div>
        <div className="card"><h3>Pedidos</h3><p className="metric">{totalPedidos}</p></div>
        <div className="card"><h3>Pedidos atrasados</h3><p className="metric">{pedidosAtrasados}</p></div>
      </div>

      <div className="stats-2" style={{ marginTop: 16 }}>
        <div className="card list-card">
          <div className="row between"><strong>Radar financeiro</strong><span className="small">Resumo atual</span></div>
          <div className="item-line"><span>Faturamento previsto em pedidos</span><strong>{currency(faturamento)}</strong></div>
          <div className="item-line"><span>Contas a receber</span><strong>{currency(receber)}</strong></div>
          <div className="item-line"><span>Contas a pagar</span><strong>{currency(pagar)}</strong></div>
          <div className="item-line"><span>Saldo estimado</span><strong>{currency(receber - pagar)}</strong></div>
        </div>

        <div className="card list-card">
          <div className="row between"><strong>Metas estratégicas</strong><span className="small">Espelhadas do módulo Metas</span></div>
          {data.metas.map((meta) => {
            const progresso = meta.valorMeta > 0 ? Math.min((meta.valorAtual / meta.valorMeta) * 100, 100) : 0;
            return (
              <div key={meta.id}>
                <div className="row between" style={{ marginBottom: 6 }}>
                  <span>{meta.titulo}</span>
                  <strong>{progresso.toFixed(0)}%</strong>
                </div>
                <div className="kpi-bar"><span style={{ width: `${progresso}%` }} /></div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="stats-2" style={{ marginTop: 16 }}>
        <div className="card list-card">
          <div className="row between"><strong>Pedidos recentes</strong><span className="small">Operação</span></div>
          {data.pedidos.slice(0, 5).map((pedido) => (
            <div className="item-line" key={pedido.id}>
              <div>
                <strong>{pedido.numero}</strong>
                <div className="small">{pedido.clienteNome} • Prazo {shortDate(pedido.prazo)}</div>
              </div>
              <div className={pedido.status === 'Atrasado' ? 'badge red' : pedido.status === 'Produção' ? 'badge blue' : 'badge amber'}>{pedido.status}</div>
            </div>
          ))}
        </div>

        <div className="card list-card">
          <div className="row between"><strong>Orçamentos em aberto</strong><span className="small">Comercial</span></div>
          {data.orcamentos.slice(0, 5).map((orc) => (
            <div className="item-line" key={orc.id}>
              <div>
                <strong>{orc.numero}</strong>
                <div className="small">{orc.clienteNome}</div>
              </div>
              <div>
                <div className={orc.status === 'Aprovado' ? 'badge green' : orc.status === 'Recusado' ? 'badge red' : 'badge amber'}>{orc.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
