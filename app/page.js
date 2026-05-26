// app/page.js
import BrandPanel from '@/components/BrandPanel';
import LoginPanel from '@/components/LoginPanel';

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full flex flex-col md:flex-row">
      {/* Panel izquierdo: marca (oculto en móvil) */}
      <BrandPanel />
      {/* Panel derecho: formulario (ocupa todo en móvil) */}
      <LoginPanel />
    </main>
  );
}
