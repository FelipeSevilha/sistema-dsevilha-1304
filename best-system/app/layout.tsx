import './globals.css';
import { AppProvider } from '@/lib/app-context';

export const metadata = {
  title: "Gráfica D'Sevilha ERP",
  description: 'Sistema local-first para operação comercial, pedidos e financeiro.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
