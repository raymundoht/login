import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata = {
  title: 'FitCore ERP – Inicia sesión',
  description: 'Accede a tu plataforma de gestión de gimnasio FitCore ERP.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={inter.className}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
