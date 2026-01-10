import { useEffect } from "react";
import { Check, ArrowDown, AlertCircle } from "lucide-react";
import logo from "@/assets/logo.png";

const PromoOrig = () => {
  useEffect(() => {
    // Cargar el script de Hotmart si no está ya cargado
    if (!document.querySelector('script[src*="hotmart-checkout-elements"]')) {
      const script = document.createElement('script');
      script.src = 'https://checkout.hotmart.com/lib/hotmart-checkout-elements.js';
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        if (window.checkoutElements) {
          window.checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel');
        }
      };
    } else {
      // Si el script ya existe, inicializar directamente
      if (window.checkoutElements) {
        window.checkoutElements.init('salesFunnel').mount('#hotmart-sales-funnel');
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal/10 via-teal-light/5 to-forest/10 flex flex-col">
      {/* Header */}
      <header className="w-full py-4 bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="container-wide">
          <div className="flex justify-center items-center">
            <img src={logo} alt="Learn the Bible Coloring" className="h-10 md:h-14 w-auto" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-6 px-4">
        <div className="w-full max-w-3xl mx-auto space-y-6">
          
          {/* Sección 1: Beneficios */}
          <section className="bg-gradient-to-br from-teal/5 to-teal-light/10 rounded-xl shadow-md p-6 border border-teal/20">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-center mb-6 text-gray-900">
              Lo Que Obtendrás con <span className="text-teal">ORÍGENES</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Más de 60 láminas para colorear",
                "Guía de color incluida",
                "Aprende Génesis y Éxodo",
                "Perfecto para imprimir",
                "Ideal para niños 4-12 años",
                "Material educativo",
                "Acceso inmediato",
                "Complementa tu colección"
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="flex-shrink-0 w-5 h-5 bg-teal rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <p className="text-base md:text-lg text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Sección 2: Reducción de Precio */}
          <section className="bg-gradient-to-br from-teal/20 to-forest/20 rounded-xl shadow-md p-4 border-2 border-teal/30">
            <div className="text-center space-y-3">
              <div className="inline-flex items-center gap-2 bg-red-500 text-white rounded-full px-3 py-1 text-xs font-bold">
                <AlertCircle className="w-3 h-3" />
                OFERTA EXCLUSIVA
              </div>
              <h2 className="text-lg md:text-xl font-heading font-bold text-gray-900">
                Descuento Especial
              </h2>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-0.5">Precio Original</p>
                  <p className="text-xl md:text-2xl text-gray-400 line-through font-bold">$8</p>
                </div>
                <ArrowDown className="w-5 h-5 text-teal" />
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-0.5">Precio con Descuento</p>
                  <p className="text-2xl md:text-3xl text-teal font-heading font-bold">$5</p>
                </div>
              </div>
              <div className="inline-block bg-teal text-white rounded-full px-4 py-1 font-bold text-xs md:text-sm">
                ¡Ahorra $3!
              </div>
              <div className="bg-yellow-100 border-2 border-yellow-400 rounded-lg p-2.5 mt-2">
                <p className="text-xs md:text-sm text-gray-800 font-semibold">
                  ⚠️ Esta oferta <strong className="text-red-600">SOLO está disponible en esta página</strong>. 
                  No podrás acceder a este descuento después de cerrar esta ventana.
                </p>
              </div>
            </div>
          </section>

          {/* Sección 3: CTA */}
          <section className="bg-gradient-to-br from-teal/5 to-teal-light/10 rounded-xl shadow-md p-6 border border-teal/20 text-center">
            <h2 className="text-xl md:text-2xl font-heading font-bold mb-3 text-gray-900">
              ¡No Pierdas Esta Oportunidad!
            </h2>
            <p className="text-base md:text-lg text-gray-700 mb-4 leading-relaxed">
              Da click en el botón de abajo para acceder al descuento especial y obtener tu ebook <strong className="text-teal">ORÍGENES</strong> al mejor precio.
            </p>
            <div className="bg-orange-100 border-2 border-orange-400 rounded-lg p-3 mb-4">
              <p className="text-sm md:text-base text-gray-800 font-semibold">
                🔒 Esta página es tu <strong className="text-orange-600">única oportunidad</strong> para obtener este descuento. 
                Si cierras esta ventana, perderás el acceso a esta oferta especial.
              </p>
            </div>
            <div className="flex justify-center">
              <ArrowDown className="w-6 h-6 text-teal animate-bounce" />
            </div>
          </section>

          {/* Hotmart Sales Funnel Widget */}
          <section className="bg-gradient-to-br from-teal/5 to-teal-light/10 rounded-xl shadow-md p-4 border border-teal/20">
            <div id="hotmart-sales-funnel" className="min-h-[500px]"></div>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 bg-white/80 backdrop-blur-sm border-t border-gray-200">
        <div className="container-wide">
          <div className="max-w-3xl mx-auto text-center space-y-3">
            <h3 className="font-heading text-lg text-gray-800">Learn the Bible Coloring</h3>
            <p className="text-xs text-gray-600">
              Ebooks de coloreo bíblico para familias y educadores
            </p>
            <div className="pt-2">
              <p className="text-xs text-gray-500">
                <strong>Soporte:</strong>{" "}
                <a href="mailto:learthebiblecoloring@gmail.com" className="text-teal hover:underline">
                  learthebiblecoloring@gmail.com
                </a>
              </p>
            </div>
            <p className="text-xs text-gray-400 pt-2">
              © {new Date().getFullYear()} Learn the Bible Coloring. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Extender el tipo Window para incluir checkoutElements
declare global {
  interface Window {
    checkoutElements: {
      init: (type: string) => {
        mount: (selector: string) => void;
      };
    };
  }
}

export default PromoOrig;
