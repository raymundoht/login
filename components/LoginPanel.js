// components/LoginPanel.js
import LoginForm from './LoginForm';
import TermsFooter from './TermsFooter';
import MobileLogo from './MobileLogo';

export default function LoginPanel() {
  return (
    <div className="flex-1 bg-white flex flex-col min-h-screen">
      {/* Header: logo en móvil (izquierda) + link demo (derecha) */}
      <div className="flex items-center justify-between px-6 sm:px-10 md:px-14 pt-8 pb-4">
        {/* Logo visible solo en móvil */}
        <MobileLogo />
        {/* Link "¿No tienes cuenta?" */}
        <p className="text-sm text-gray-500 font-medium text-right">
          ¿No tienes cuenta?{' '}
          <a
            href="#"
            className="text-[#6366f1] hover:underline font-semibold transition-colors"
          >
            Solicita una demo
          </a>
        </p>
      </div>

      {/* Formulario centrado verticalmente */}
      <div className="flex-1 flex items-center justify-center px-6 sm:px-10 py-8">
        <div className="w-full max-w-[420px]">
          <LoginForm />
        </div>
      </div>

      {/* Footer de términos */}
      <div className="px-6 sm:px-10 pb-8">
        <TermsFooter />
      </div>
    </div>
  );
}
