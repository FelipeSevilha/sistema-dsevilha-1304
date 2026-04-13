'use client';


import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/app-context';

export default function LoginPage() {
  const { login } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState('felipe@graficadesevilha.com.br');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = login(email, password);
    if (!ok) {
      setError('E-mail ou senha inválidos.');
      return;
    }
    router.push('/dashboard');
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h1>ERP D&apos;Sevilha</h1>
        <p>Sistema organizado para clientes, orçamentos, pedidos, financeiro e metas.</p>
        <form onSubmit={handleSubmit} className="grid" style={{ marginTop: 20 }}>
          <input className="input" placeholder="E-mail" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" placeholder="Senha" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error ? <div className="badge red">{error}</div> : null}
          <button className="btn primary" type="submit">Entrar no sistema</button>
        </form>
        <div className="login-demo">
          <strong style={{ display: 'block', marginBottom: 8 }}>Acesso demo</strong>
          <div className="small" style={{ color: '#cbd5e1' }}>Felipe Sevilha — felipe@graficadesevilha.com.br</div>
          <div className="small" style={{ color: '#cbd5e1' }}>Wanessa Castro — wanessa@graficadesevilha.com.br</div>
          <div className="small" style={{ color: '#cbd5e1' }}>Senha padrão: 123456</div>
        </div>
      </div>
    </div>
  );
}
