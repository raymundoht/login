'use client';

// components/LoginForm.js
import { useState } from 'react';
import EmailIcon from './icons/EmailIcon';
import LockIcon from './icons/LockIcon';
import GoogleIcon from './icons/GoogleIcon';
import { EyeOpenIcon, EyeClosedIcon } from './icons/EyeIcon';

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="space-y-7 w-full">
      {/* Encabezado */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          ¡Bienvenido de vuelta!
        </h2>
        <p className="text-gray-400 text-sm font-light">
          Inicia sesión para continuar
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* Campo: Correo electrónico */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-xs font-semibold text-gray-700 tracking-wide uppercase block"
          >
            Correo electrónico
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
              <EmailIcon />
            </span>
            <input
              id="email"
              type="email"
              placeholder="ejemplo@fitcore.com"
              className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-sm outline-none text-gray-800 placeholder-gray-400 focus:border-[#6366f1] focus:ring-2 focus:ring-[#6366f1]/10 transition-all"
            />
          </div>
        </div>

        {/* Campo: Contraseña */}
        <div className="space-y-2">
          <label
            htmlFor="password"
            className="text-xs font-semibold text-gray-700 tracking-wide uppercase block"
          >
            Contraseña
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
              <LockIcon />
            </span>
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Tu contraseña"
              className="w-full pl-11 pr-11 py-3.5 bg-white border border-gray-200 rounded-xl text-sm outline-none text-gray-800 placeholder-gray-400 focus:border-[#6366f1] focus:ring-2 focus:ring-[#6366f1]/10 transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeClosedIcon /> : <EyeOpenIcon />}
            </button>
          </div>
        </div>

        {/* Recordarme + ¿Olvidaste tu contraseña? */}
        <div className="flex items-center justify-between text-sm pt-1 flex-wrap gap-2">
          <label className="flex items-center gap-2 text-gray-600 cursor-pointer select-none font-medium">
            <input
              type="checkbox"
              className="w-4 h-4 accent-[#6366f1] border-gray-300 rounded focus:ring-[#6366f1] transition-all"
            />
            Recordarme
          </label>
          <a
            href="#"
            className="text-[#6366f1] font-semibold hover:underline transition-colors"
          >
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        {/* Botón Iniciar Sesión */}
        <button
          type="submit"
          className="w-full bg-[#6366f1] hover:bg-[#5356e3] text-white font-medium py-3.5 px-4 rounded-xl shadow-lg shadow-[#6366f1]/20 active:scale-[0.99] transition-all text-sm"
        >
          Iniciar sesión
        </button>
      </form>

      {/* Divisor */}
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-100" />
        </div>
        <span className="relative bg-white px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">
          o continúa con
        </span>
      </div>

      {/* Botón Google */}
      <button
        type="button"
        className="w-full bg-white hover:bg-gray-50 text-gray-700 font-medium py-3.5 px-4 border border-gray-200 rounded-xl flex items-center justify-center gap-2.5 shadow-sm active:scale-[0.99] transition-all text-sm"
      >
        <GoogleIcon />
        Continuar con Google
      </button>
    </div>
  );
}
