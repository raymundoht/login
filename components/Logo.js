// components/Logo.js
export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      {/* Barras decorativas estilo FitCore */}
      <div className="flex flex-col gap-1">
        <span className="w-6 h-1.5 bg-[#6366f1] rounded-full -skew-x-12 block" />
        <span className="w-8 h-1.5 bg-white rounded-full -skew-x-12 block" />
        <span className="w-5 h-1.5 bg-white rounded-full -skew-x-12 block" />
      </div>
      {/* Texto del logo */}
      <div>
        <h1 className="text-white font-black text-xl tracking-wider leading-none">
          FITCORE
        </h1>
        <p className="text-gray-400 text-[10px] tracking-[0.2em] font-medium mt-0.5">
          ERP GYM
        </p>
      </div>
    </div>
  );
}
