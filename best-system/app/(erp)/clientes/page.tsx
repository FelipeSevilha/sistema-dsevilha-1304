'use client';


import { useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Modal } from '@/components/shared/Modal';
import { useApp } from '@/lib/app-context';
import { Cliente } from '@/lib/types';

const emptyForm: Omit<Cliente, 'id' | 'createdAt'> = {
  razaoSocial: '', cnpj: '', inscricaoEstadual: '', cep: '', endereco: '', numero: '', contato: '', telefone: '', email: '', setor: 'Compras', ativo: true,
};

export default function ClientesPage() {
  const { data, addCliente, updateCliente, deleteCliente } = useApp();
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Cliente | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => data.clientes.filter((item) =>
    [item.razaoSocial, item.cnpj, item.contato, item.email].join(' ').toLowerCase().includes(search.toLowerCase())
  ), [data.clientes, search]);

  const save = () => {
    if (!form.razaoSocial || !form.cnpj) return;
    if (editing) updateCliente(editing.id, form);
    else addCliente(form);
    setOpen(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <AppShell title="Clientes" subtitle="Cadastro organizado para base comercial e relacionamento.">
      <div className="page-head">
        <div>
          <h3>Base de clientes</h3>
          <p>Layout pronto para crescer depois com automações e Supabase.</p>
        </div>
        <button className="btn primary" onClick={() => { setEditing(null); setForm(emptyForm); setOpen(true); }}>Novo cliente</button>
      </div>

      <div className="toolbar">
        <input className="input" placeholder="Buscar por razão social, CNPJ, contato ou e-mail" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Razão social</th><th>CNPJ</th><th>Contato</th><th>Telefone</th><th>Setor</th><th>Status</th><th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.razaoSocial}</strong><div className="small">{item.email}</div></td>
                <td>{item.cnpj}</td>
                <td>{item.contato}</td>
                <td>{item.telefone}</td>
                <td>{item.setor}</td>
                <td><span className={item.ativo ? 'badge green' : 'badge slate'}>{item.ativo ? 'Ativo' : 'Inativo'}</span></td>
                <td>
                  <div className="actions">
                    <button className="btn ghost" onClick={() => { setEditing(item); setForm({ ...item, }); setOpen(true); }}>Editar</button>
                    <button className="btn ghost" onClick={() => deleteCliente(item.id)}>Excluir</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length ? <div className="empty">Nenhum cliente encontrado.</div> : null}
      </div>

      <Modal open={open} title={editing ? 'Editar cliente' : 'Novo cliente'} onClose={() => setOpen(false)}>
        <div className="form-grid">
          <input className="input full" placeholder="Razão Social" value={form.razaoSocial} onChange={(e) => setForm({ ...form, razaoSocial: e.target.value })} />
          <input className="input" placeholder="CNPJ" value={form.cnpj} onChange={(e) => setForm({ ...form, cnpj: e.target.value })} />
          <input className="input" placeholder="Inscrição Estadual" value={form.inscricaoEstadual} onChange={(e) => setForm({ ...form, inscricaoEstadual: e.target.value })} />
          <input className="input" placeholder="CEP" value={form.cep} onChange={(e) => setForm({ ...form, cep: e.target.value })} />
          <input className="input" placeholder="Endereço" value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} />
          <input className="input" placeholder="Número" value={form.numero} onChange={(e) => setForm({ ...form, numero: e.target.value })} />
          <input className="input" placeholder="Contato" value={form.contato} onChange={(e) => setForm({ ...form, contato: e.target.value })} />
          <input className="input" placeholder="Telefone" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
          <input className="input" placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <select className="select" value={form.setor} onChange={(e) => setForm({ ...form, setor: e.target.value })}>
            <option>Compras</option><option>Financeiro</option><option>Proprietário</option>
          </select>
          <select className="select full" value={String(form.ativo)} onChange={(e) => setForm({ ...form, ativo: e.target.value === 'true' })}>
            <option value="true">Cliente ativo</option>
            <option value="false">Cliente inativo</option>
          </select>
        </div>
        <div className="row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
          <button className="btn secondary" onClick={() => setOpen(false)}>Cancelar</button>
          <button className="btn primary" onClick={save}>Salvar cliente</button>
        </div>
      </Modal>
    </AppShell>
  );
}
