// components/MobileLogo.js
// Logo de FitCore visible solo en pantallas móviles (md:hidden)
export default function MobileLogo() {
  return (
    <div className="flex items-center gap-2.5 md:hidden">
      {/* Barras decorativas */}
      <div className="flex flex-col gap-1">
        <span className="w-5 h-1.5 bg-[#6366f1] rounded-full -skew-x-12 block" />
        <span className="w-7 h-1.5 bg-[#0d0b1e] rounded-full -skew-x-12 block" />
        <span className="w-4 h-1.5 bg-[#0d0b1e] rounded-full -skew-x-12 block" />
      </div>
      {/* Texto */}
      <div>
        <p className="text-[#0d0b1e] font-black text-lg tracking-wider leading-none">
          FITCORE
        </p>
        <p className="text-gray-400 text-[9px] tracking-[0.2em] font-medium mt-0.5">
          ERP GYM
        </p>
      </div>
    </div>
  );
}
