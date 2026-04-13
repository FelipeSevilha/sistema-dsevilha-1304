'use client';


import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { seedData } from './seed';
import { AppUser, Cliente, ContaFinanceira, ERPData, MetaItem, Orcamento, Pedido } from './types';
import { nextCode, uid } from './utils';

const STORAGE_KEY = 'dsevilha_erp_local_v2';
const SESSION_KEY = 'dsevilha_erp_session';

interface AppContextValue {
  currentUser: AppUser | null;
  data: ERPData;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addCliente: (payload: Omit<Cliente, 'id' | 'createdAt'>) => void;
  updateCliente: (id: string, payload: Omit<Cliente, 'id' | 'createdAt'>) => void;
  deleteCliente: (id: string) => void;
  addOrcamento: (payload: Omit<Orcamento, 'id' | 'numero' | 'createdAt'>) => void;
  updateOrcamento: (id: string, payload: Omit<Orcamento, 'id' | 'numero' | 'createdAt'>) => void;
  deleteOrcamento: (id: string) => void;
  addPedido: (payload: Omit<Pedido, 'id' | 'numero' | 'createdAt'>) => void;
  updatePedido: (id: string, payload: Omit<Pedido, 'id' | 'numero' | 'createdAt'>) => void;
  deletePedido: (id: string) => void;
  addMeta: (payload: Omit<MetaItem, 'id'>) => void;
  updateMeta: (id: string, payload: Omit<MetaItem, 'id'>) => void;
  deleteMeta: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function computePedidosStatus(pedidos: Pedido[]): Pedido[] {
  const today = new Date();
  return pedidos.map((pedido) => {
    if (['Entregue'].includes(pedido.status)) return pedido;
    const prazo = new Date(pedido.prazo + 'T23:59:59');
    if (prazo < today && !['Pronto', 'Entregue'].includes(pedido.status)) {
      return { ...pedido, status: 'Atrasado' };
    }
    return pedido;
  });
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ERPData>(seedData);
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: ERPData = JSON.parse(stored);
        setData({ ...parsed, pedidos: computePedidosStatus(parsed.pedidos) });
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
      }
      const sessionUserId = localStorage.getItem(SESSION_KEY);
      if (sessionUserId) {
        const all = stored ? (JSON.parse(stored) as ERPData).users : seedData.users;
        const user = all.find((item) => item.id === sessionUserId) ?? null;
        setCurrentUser(user);
      }
    } catch {
      setData(seedData);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...data, pedidos: computePedidosStatus(data.pedidos) }));
  }, [data]);

  const login = (email: string, password: string) => {
    const found = data.users.find((item) => item.email === email && item.password === password && item.active);
    if (!found) return false;
    setCurrentUser(found);
    localStorage.setItem(SESSION_KEY, found.id);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(SESSION_KEY);
  };

  const value = useMemo<AppContextValue>(() => ({
    currentUser,
    data: { ...data, pedidos: computePedidosStatus(data.pedidos) },
    login,
    logout,
    addCliente: (payload) => setData((prev) => ({
      ...prev,
      clientes: [{ id: uid('cli'), createdAt: new Date().toISOString().slice(0, 10), ...payload }, ...prev.clientes]
    })),
    updateCliente: (id, payload) => setData((prev) => ({
      ...prev,
      clientes: prev.clientes.map((item) => item.id === id ? { ...item, ...payload } : item)
    })),
    deleteCliente: (id) => setData((prev) => ({ ...prev, clientes: prev.clientes.filter((item) => item.id !== id) })),
    addOrcamento: (payload) => setData((prev) => ({
      ...prev,
      orcamentos: [{ id: uid('orc'), numero: nextCode('ORC', prev.orcamentos.map((o) => o.numero)), createdAt: new Date().toISOString().slice(0, 10), ...payload }, ...prev.orcamentos]
    })),
    updateOrcamento: (id, payload) => setData((prev) => ({
      ...prev,
      orcamentos: prev.orcamentos.map((item) => item.id === id ? { ...item, ...payload } : item)
    })),
    deleteOrcamento: (id) => setData((prev) => ({ ...prev, orcamentos: prev.orcamentos.filter((item) => item.id !== id) })),
    addPedido: (payload) => setData((prev) => ({
      ...prev,
      pedidos: [{ id: uid('ped'), numero: nextCode('PED', prev.pedidos.map((o) => o.numero)), createdAt: new Date().toISOString().slice(0, 10), ...payload }, ...prev.pedidos]
    })),
    updatePedido: (id, payload) => setData((prev) => ({
      ...prev,
      pedidos: prev.pedidos.map((item) => item.id === id ? { ...item, ...payload } : item)
    })),
    deletePedido: (id) => setData((prev) => ({ ...prev, pedidos: prev.pedidos.filter((item) => item.id !== id) })),
    addMeta: (payload) => setData((prev) => ({ ...prev, metas: [{ id: uid('meta'), ...payload }, ...prev.metas] })),
    updateMeta: (id, payload) => setData((prev) => ({ ...prev, metas: prev.metas.map((item) => item.id === id ? { ...item, ...payload } : item) })),
    deleteMeta: (id) => setData((prev) => ({ ...prev, metas: prev.metas.filter((item) => item.id !== id) })),
  }), [currentUser, data]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
