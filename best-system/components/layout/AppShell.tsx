'use client';


import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BarChart3, Briefcase, DollarSign, FileText, LayoutDashboard, LogOut, Target, Users } from 'lucide-react';
import { useApp } from '@/lib/app-context';

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/clientes', label: 'Clientes', icon: Users },
  { href: '/orcamentos', label: 'Orçamentos', icon: FileText },
  { href: '/pedidos', label: 'Pedidos', icon: Briefcase },
  { href: '/financeiro', label: 'Financeiro', icon: DollarSign },
  { href: '/metas', label: 'Metas', icon: Target },
];

export function AppShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, logout } = useApp();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <h1>Gráfica D&apos;Sevilha</h1>
          <p>ERP comercial local-first</p>
        </div>
        <nav className="nav">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={pathname === item.href ? 'active' : ''}>
                <Icon size={18} /> {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <div className="row between">
            <div>
              <strong style={{ display: 'block', fontSize: 14 }}>{currentUser?.name}</strong>
              <span className="small" style={{ color: '#cbd5e1' }}>{currentUser?.role === 'admin' ? 'Administrador' : 'Vendedor'}</span>
            </div>
            <button className="btn ghost" onClick={() => { logout(); router.push('/login'); }}>
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>

      <div className="main">
        <header className="topbar">
          <div>
            <h2>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <div className="row" style={{ alignItems: 'center' }}>
            <div className="badge blue"><BarChart3 size={14} /> Operação local</div>
            <div className="badge green">Pronto para próxima etapa com Supabase</div>
          </div>
        </header>
        <main className="content">{children}</main>
      </div>
    </div>
  );
}
