// components/BrandPanel.js
import Logo from './Logo';
import MetricCard from './MetricCard';

export default function BrandPanel() {
  return (
    <div className="hidden md:flex md:w-[42%] lg:w-[45%] bg-[#0d0b1e] relative p-10 lg:p-14 flex-col justify-between overflow-hidden min-h-screen">
      {/* Imagen de fondo con overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1000&auto=format&fit=crop')`,
        }}
      />
      {/* Gradiente superior/inferior */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0b1e]/80 via-transparent to-[#0d0b1e]/90 z-0" />

      {/* Logo */}
      <div className="relative z-10">
        <Logo />
      </div>

      {/* Copy central + tarjeta glassmorphic */}
      <div className="relative z-10 my-auto max-w-sm">
        <h2 className="text-white text-2xl lg:text-3xl font-bold leading-tight tracking-tight">
          Gestiona tu gimnasio <br />
          <span className="text-[#6366f1]">de forma inteligente</span>
        </h2>
        <p className="text-gray-400 text-sm mt-4 leading-relaxed font-light">
          Controla miembros, planes, pagos y más desde una sola plataforma.
        </p>
        <MetricCard />
      </div>

      {/* Pagination dots */}
      <div className="relative z-10 flex gap-2">
        <span className="w-6 h-2 bg-[#6366f1] rounded-full block" />
        <span className="w-2 h-2 bg-white/20 rounded-full block" />
        <span className="w-2 h-2 bg-white/20 rounded-full block" />
        <span className="w-2 h-2 bg-white/20 rounded-full block" />
      </div>
    </div>
  );
}
