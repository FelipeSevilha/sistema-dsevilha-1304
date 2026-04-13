'use client';


import { AppShell } from '@/components/layout/AppShell';
import { useApp } from '@/lib/app-context';
import { currency, shortDate } from '@/lib/utils';

export default function FinanceiroPage() {
  const { data } = useApp();
  const receber = data.financeiro.filter((item) => item.tipo === 'receber');
  const pagar = data.financeiro.filter((item) => item.tipo === 'pagar');
  const totalReceber = receber.reduce((sum, item) => sum + item.valor, 0);
  const totalPagar = pagar.reduce((sum, item) => sum + item.valor, 0);
  const saldo = totalReceber - totalPagar;

  return (
    <AppShell title="Financeiro" subtitle="Leitura consolidada com espelho das metas financeiras.">
      <div className="grid cards">
        <div className="card"><h3>Contas a receber</h3><p className="metric">{currency(totalReceber)}</p></div>
        <div className="card"><h3>Contas a pagar</h3><p className="metric">{currency(totalPagar)}</p></div>
        <div className="card"><h3>Saldo previsto</h3><p className="metric">{currency(saldo)}</p></div>
        <div className="card"><h3>Metas espelhadas</h3><p className="metric">{data.metas.length}</p></div>
      </div>

      <div className="stats-2" style={{ marginTop: 16 }}>
        <div className="card table-wrap">
          <div className="page-head" style={{ marginBottom: 0 }}>
            <div>
              <h3 style={{ fontSize: 20 }}>Lançamentos</h3>
              <p>Visão local para fluxo financeiro.</p>
            </div>
          </div>
          <table>
            <thead>
              <tr><th>Tipo</th><th>Descrição</th><th>Categoria</th><th>Vencimento</th><th>Valor</th><th>Status</th></tr>
            </thead>
            <tbody>
              {data.financeiro.map((item) => (
                <tr key={item.id}>
                  <td><span className={item.tipo === 'receber' ? 'badge green' : 'badge red'}>{item.tipo === 'receber' ? 'Receber' : 'Pagar'}</span></td>
                  <td>{item.descricao}</td>
                  <td>{item.categoria}</td>
                  <td>{shortDate(item.vencimento)}</td>
                  <td>{currency(item.valor)}</td>
                  <td><span className={item.status === 'Pendente' ? 'badge amber' : 'badge green'}>{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card list-card">
          <div className="row between"><strong>Metas financeiras</strong><span className="small">Somente leitura</span></div>
          <p className="small">Esses cards são uma cópia direta do módulo Metas, sem edição aqui.</p>
          {data.metas.map((meta) => {
            const progresso = meta.valorMeta > 0 ? Math.min((meta.valorAtual / meta.valorMeta) * 100, 100) : 0;
            return (
              <div className="card" key={meta.id} style={{ padding: 16 }}>
                <div className="row between"><strong>{meta.titulo}</strong><span className="badge blue">{meta.periodo}</span></div>
                <div className="small" style={{ margin: '8px 0 10px' }}>{meta.responsavel}</div>
                <div className="row between"><span>Atual</span><strong>{currency(meta.valorAtual)}</strong></div>
                <div className="row between"><span>Meta</span><strong>{currency(meta.valorMeta)}</strong></div>
                <div className="kpi-bar" style={{ marginTop: 10 }}><span style={{ width: `${progresso}%` }} /></div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
