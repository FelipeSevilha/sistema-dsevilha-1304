'use client';


import { useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Modal } from '@/components/shared/Modal';
import { useApp } from '@/lib/app-context';
import { Orcamento } from '@/lib/types';
import { currency, shortDate } from '@/lib/utils';

const emptyForm: Omit<Orcamento, 'id' | 'numero' | 'createdAt'> = {
  clienteId: '', clienteNome: '', descricao: '', quantidade: 1, valor: 0, status: 'Aguardando', validade: '',
};

export default function OrcamentosPage() {
  const { data, addOrcamento, updateOrcamento, deleteOrcamento } = useApp();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Orcamento | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => data.orcamentos.filter((item) =>
    [item.numero, item.clienteNome, item.descricao, item.status].join(' ').toLowerCase().includes(search.toLowerCase())
  ), [data.orcamentos, search]);

  const handleClient = (clienteId: string) => {
    const cliente = data.clientes.find((item) => item.id === clienteId);
    setForm((prev) => ({ ...prev, clienteId, clienteNome: cliente?.razaoSocial ?? '' }));
  };

  const save = () => {
    if (!form.clienteNome || !form.descricao) return;
    if (editing) updateOrcamento(editing.id, form);
    else addOrcamento(form);
    setOpen(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <AppShell title="Orçamentos" subtitle="Cadastro comercial com base pronta para conversão em pedidos.">
      <div className="page-head">
        <div>
          <h3>Controle de orçamentos</h3>
          <p>Numeração automática e status organizados.</p>
        </div>
        <button className="btn primary" onClick={() => { setEditing(null); setForm(emptyForm); setOpen(true); }}>Novo orçamento</button>
      </div>

      <div className="toolbar">
        <input className="input" placeholder="Buscar por número, cliente, descrição ou status" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Número</th><th>Cliente</th><th>Descrição</th><th>Valor</th><th>Validade</th><th>Status</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.numero}</strong></td>
                <td>{item.clienteNome}</td>
                <td>{item.descricao}</td>
                <td>{currency(item.valor)}</td>
                <td>{shortDate(item.validade)}</td>
                <td><span className={item.status === 'Aprovado' ? 'badge green' : item.status === 'Recusado' ? 'badge red' : 'badge amber'}>{item.status}</span></td>
                <td>
                  <div className="actions">
                    <button className="btn ghost" onClick={() => window.print()}>PDF</button>
                    <button className="btn ghost" onClick={() => { setEditing(item); setForm({ clienteId: item.clienteId, clienteNome: item.clienteNome, descricao: item.descricao, quantidade: item.quantidade, valor: item.valor, status: item.status, validade: item.validade }); setOpen(true); }}>Editar</button>
                    <button className="btn ghost" onClick={() => deleteOrcamento(item.id)}>Excluir</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length ? <div className="empty">Nenhum orçamento encontrado.</div> : null}
      </div>

      <Modal open={open} title={editing ? 'Editar orçamento' : 'Novo orçamento'} onClose={() => setOpen(false)}>
        <div className="form-grid">
          <select className="select full" value={form.clienteId} onChange={(e) => handleClient(e.target.value)}>
            <option value="">Selecione um cliente</option>
            {data.clientes.map((cliente) => <option key={cliente.id} value={cliente.id}>{cliente.razaoSocial}</option>)}
          </select>
          <input className="input full" placeholder="Descrição do orçamento" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
          <input className="input" type="number" min="1" placeholder="Quantidade" value={form.quantidade} onChange={(e) => setForm({ ...form, quantidade: Number(e.target.value) })} />
          <input className="input" type="number" min="0" placeholder="Valor" value={form.valor} onChange={(e) => setForm({ ...form, valor: Number(e.target.value) })} />
          <input className="input" type="date" value={form.validade} onChange={(e) => setForm({ ...form, validade: e.target.value })} />
          <select className="select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Orcamento['status'] })}>
            <option>Aguardando</option><option>Aprovado</option><option>Recusado</option><option>Convertido</option>
          </select>
        </div>
        <div className="row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
          <button className="btn secondary" onClick={() => setOpen(false)}>Cancelar</button>
          <button className="btn primary" onClick={save}>Salvar orçamento</button>
        </div>
      </Modal>
    </AppShell>
  );
}
