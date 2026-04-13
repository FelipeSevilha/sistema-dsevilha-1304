'use client';


import { useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Modal } from '@/components/shared/Modal';
import { useApp } from '@/lib/app-context';
import { MetaItem } from '@/lib/types';
import { currency } from '@/lib/utils';

const emptyForm: Omit<MetaItem, 'id'> = {
  titulo: '', responsavel: '', periodo: '3 meses', valorMeta: 0, valorAtual: 0, descricao: ''
};

export default function MetasPage() {
  const { data, addMeta, updateMeta, deleteMeta } = useApp();
  const [periodo, setPeriodo] = useState('Todos');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<MetaItem | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(() => data.metas.filter((item) => periodo === 'Todos' || item.periodo === periodo), [data.metas, periodo]);

  const save = () => {
    if (!form.titulo) return;
    if (editing) updateMeta(editing.id, form);
    else addMeta(form);
    setOpen(false);
    setEditing(null);
    setForm(emptyForm);
  };

  return (
    <AppShell title="Metas" subtitle="Área 100% editável com cards para 3 meses, 6 meses e 1 ano.">
      <div className="page-head">
        <div>
          <h3>Metas estratégicas e por vendedor</h3>
          <p>Os mesmos cards daqui aparecem no Financeiro em modo somente leitura.</p>
        </div>
        <button className="btn primary" onClick={() => { setEditing(null); setForm(emptyForm); setOpen(true); }}>Nova meta</button>
      </div>

      <div className="toolbar">
        <select className="select" value={periodo} onChange={(e) => setPeriodo(e.target.value)}>
          <option>Todos</option><option>3 meses</option><option>6 meses</option><option>1 ano</option>
        </select>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}>
        {filtered.map((meta) => {
          const progresso = meta.valorMeta > 0 ? Math.min((meta.valorAtual / meta.valorMeta) * 100, 100) : 0;
          return (
            <div className="card" key={meta.id}>
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ marginBottom: 8 }}>{meta.periodo}</h3>
                  <strong style={{ fontSize: 20 }}>{meta.titulo}</strong>
                  <div className="small" style={{ marginTop: 6 }}>{meta.responsavel}</div>
                </div>
                <span className="badge blue">{progresso.toFixed(0)}%</span>
              </div>
              <p className="small" style={{ margin: '12px 0' }}>{meta.descricao}</p>
              <div className="row between"><span>Atual</span><strong>{currency(meta.valorAtual)}</strong></div>
              <div className="row between"><span>Meta</span><strong>{currency(meta.valorMeta)}</strong></div>
              <div className="kpi-bar" style={{ marginTop: 10 }}><span style={{ width: `${progresso}%` }} /></div>
              <div className="actions" style={{ marginTop: 16 }}>
                <button className="btn ghost" onClick={() => { setEditing(meta); setForm({ titulo: meta.titulo, responsavel: meta.responsavel, periodo: meta.periodo, valorMeta: meta.valorMeta, valorAtual: meta.valorAtual, descricao: meta.descricao }); setOpen(true); }}>Editar</button>
                <button className="btn ghost" onClick={() => deleteMeta(meta.id)}>Excluir</button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={open} title={editing ? 'Editar meta' : 'Nova meta'} onClose={() => setOpen(false)}>
        <div className="form-grid">
          <input className="input full" placeholder="Título da meta" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} />
          <input className="input" placeholder="Responsável / vendedor" value={form.responsavel} onChange={(e) => setForm({ ...form, responsavel: e.target.value })} />
          <select className="select" value={form.periodo} onChange={(e) => setForm({ ...form, periodo: e.target.value as MetaItem['periodo'] })}>
            <option>3 meses</option><option>6 meses</option><option>1 ano</option>
          </select>
          <input className="input" type="number" min="0" placeholder="Valor da meta" value={form.valorMeta} onChange={(e) => setForm({ ...form, valorMeta: Number(e.target.value) })} />
          <input className="input" type="number" min="0" placeholder="Valor atual" value={form.valorAtual} onChange={(e) => setForm({ ...form, valorAtual: Number(e.target.value) })} />
          <textarea className="textarea full" placeholder="Descrição" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
        </div>
        <div className="row" style={{ marginTop: 16, justifyContent: 'flex-end' }}>
          <button className="btn secondary" onClick={() => setOpen(false)}>Cancelar</button>
          <button className="btn primary" onClick={save}>Salvar meta</button>
        </div>
      </Modal>
    </AppShell>
  );
}
