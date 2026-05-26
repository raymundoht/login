// components/TermsFooter.js
// Pie de página con enlaces a términos y política de privacidad
export default function TermsFooter() {
  return (
    <p className="text-center text-[11px] text-gray-400 font-light mt-6">
      Al iniciar sesión, aceptas nuestros{' '}
      <a href="#" className="text-[#6366f1] hover:underline font-normal">
        Términos de servicio
      </a>{' '}
      y{' '}
      <a href="#" className="text-[#6366f1] hover:underline font-normal">
        Política de privacidad
      </a>
    </p>
  );
}
