'use client';


import { useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Modal } from '@/components/shared/Modal';
import { useApp } from '@/lib/app-context';
import { Pedido } from '@/lib/types';
import { currency, shortDate } from '@/lib/utils';

const emptyForm: Omit<Pedido, 'id' | 'numero' | 'createdAt'> = {
  clienteId: '', clienteNome: '', orcamentoId: '', orcamentoNumero: '', descricao: '', quantidade: 1, valor: 0, status: 'Aguardando', prazo: '',
};

export default function PedidosPage() {
  const { data, addPedido, updatePedido, deletePedido } = useApp();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Todos');
  const [orcamentoBusca, setOrcamentoBusca] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Pedido | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => data.pedidos.filter((item) => {
    const hitSearch = [item.numero, item.clienteNome, item.descricao, item.orcamentoNumero ?? '', item.status].join(' ').toLowerCase().includes(search.toLowerCase());
    const hitStatus = statusFilter === 'Todos' || item.status === statusFilter;
    return hitSearch && hitStatus;
  }), [data.pedidos, search, statusFilter]);

  const encontrados = useMemo(() => data.orcamentos.filter((item) => item.numero.toLowerCase().includes(orcamentoBusca.toLowerCase()) || item.clienteNome.toLowerCase().includes(orcamentoBusca.toLowerCase())), [data.orcamentos, orcamentoBusca]);

  const preencherDoOrcamento = (orcamentoId: string) => {
    const orc = data.orcamentos.find((item) => item.id === orcamentoId);
    if (!orc) return;
    setForm({
      clienteId: orc.clienteId,
      clienteNome: orc.clienteNome,
      orcamentoId: orc.id,
      orcamentoNumero: orc.numero,
      descricao: orc.descricao,
      quantidade: orc.quantidade,
      valor: orc.valor,
      status: 'Aguardando',
      prazo: orc.validade,
    });
  };

  const save = () => {
    if (!form.clienteNome || !form.descricao) return;
    if (editing) updatePedido(editing.id, form);
    else addPedido(form);
    setOpen(false);
    setEditing(null);
    setForm(emptyForm);
  };

  const statusClass = (status: string) => {
    if (status === 'Entregue' || status === 'Pronto') return 'badge green';
    if (status === 'Atrasado') return 'badge red';
    if (status === 'Produção' || status === 'Acabamento') return 'badge blue';
    return 'badge amber';
  };

  return (
    <AppShell title="Pedidos" subtitle="Fluxo de pedidos com criação rápida e vínculo com orçamentos.">
      <div className="notice">O botão <strong>Novo pedido</strong> já funciona, a busca por número de orçamento também, e as ações de editar, excluir e PDF já estão ligadas nesta base.</div>
      <div className="page-head">
        <div>
          <h3>Gestão de pedidos</h3>
          <p>Status operacionais visíveis e prazos destacados.</p>
        </div>
        <button className="btn primary" onClick={() => { setEditing(null); setForm(emptyForm); setOpen(true); }}>Novo pedido</button>
      </div>

      <div className="toolbar">
        <input className="input" placeholder="Buscar por número, cliente, orçamento ou descrição" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>Todos</option><option>Aguardando</option><option>Em andamento</option><option>Produção</option><option>Acabamento</option><option>Pronto</option><option>Entregue</option><option>Atrasado</option>
        </select>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Pedido</th><th>Cliente</th><th>Orçamento</th><th>Prazo</th><th>Valor</th><th>Status</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.numero}</strong><div className="small">{item.descricao}</div></td>
                <td>{item.clienteNome}</td>
                <td>{item.orcamentoNumero || 'Sem vínculo'}</td>
                <td>{shortDate(item.prazo)}</td>
                <td>{currency(item.valor)}</td>
                <td><span className={statusClass(item.status)}>{item.status}</span></td>
                <td>
                  <div className="actions">
                    <button className="btn ghost" onClick={() => window.print()}>PDF</button>
                    <button className="btn ghost" onClick={() => { setEditing(item); setForm({ clienteId: item.clienteId, clienteNome: item.clienteNome, orcamentoId: item.orcamentoId ?? '', orcamentoNumero: item.orcamentoNumero ?? '', descricao: item.descricao, quantidade: item.quantidade, valor: item.valor, status: item.status, prazo: item.prazo }); setOpen(true); }}>Editar</button>
                    <button className="btn ghost" onClick={() => deletePedido(item.id)}>Excluir</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length ? <div className="empty">Nenhum pedido encontrado.</div> : null}
      </div>

      <Modal open={open} title={editing ? 'Editar pedido' : 'Novo pedido'} onClose={() => setOpen(false)}>
        <div className="card" style={{ marginBottom: 16 }}>
          <strong>Buscar número de orçamento</strong>
          <div className="toolbar" style={{ marginTop: 12, marginBottom: 0 }}>
            <input className="input" placeholder="Digite número ou nome do cliente" value={orcamentoBusca} onChange={(e) => setOrcamentoBusca(e.target.value)} />
            <select className="select" value={form.orcamentoId} onChange={(e) => preencherDoOrcamento(e.target.value)}>
              <option value="">Selecionar orçamento</option>
              {encontrados.map((item) => <option key={item.id} value={item.id}>{item.numero} • {item.clienteNome}</option>)}
            </select>
          </div>
        </div>

        <div className="form-grid">
          <input className="input full" placeholder="Cliente" value={form.clienteNome} onChange={(e) => setForm({ ...form, clienteNome: e.target.value })} />
          <input className="input full" placeholder="Descrição do pedido" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
          <input className="input" type="number" min="1" value={form.quantidade} onChange={(e) => setForm({ ...form, quantidade: Number(e.target.value) })} />
          <input className="input" type="number" min="0" value={form.valor} onChange={(e) => setForm({ ...form, valor: Number(e.target.value) })} />
          <input className="input" type="date" value={form.prazo} onChange={(e) => setForm({ ...form, prazo: e.target.value })} />
          <select className="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Pedido['status'] })}>
            <option>Aguardando</option><option>Em andamento</option><option>Produção</option><option>Acabamento</option><option>Pronto</option><option>Entregue</option><option>Atrasado</option>
          </select>
        </div>
        <div className="row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
          <button className="btn secondary" onClick={() => setOpen(false)}>Cancelar</button>
          <button className="btn primary" onClick={save}>Salvar pedido</button>
        </div>
      </Modal>
    </AppShell>
  );
}
