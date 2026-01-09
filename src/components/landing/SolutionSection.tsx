import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import josephImg from "@/assets/joseph-illustration.jpeg";
import jonahImg from "@/assets/jonah-illustration.jpeg";

const HOTMART_LINK = "https://pay.hotmart.com/K103047546V?checkoutMode=10&bid=1767909334615";

const features = [
  "Historias bíblicas narradas con amor y fidelidad",
  "Ilustraciones diseñadas para colorear",
  "Actividades creativas para cada historia",
  "Reflexiones breves para conversar en familia",
  "Espacios para orar y compartir juntos"
];

export const SolutionSection = () => {
  return (
    <section id="contenido" className="bg-gradient-to-b from-card to-cream section-padding relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-48 h-48 bg-teal/10 rounded-full blur-3xl" />

      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-forest/10 text-forest px-4 py-2 rounded-full text-sm font-semibold mb-4">
            La Solución
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            Historias para{" "}
            <span className="text-gradient-gold">Colorear y Aprender</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Un ebook que combina la Palabra de Dios con actividades creativas, 
            diseñado para que los niños aprendan mientras se divierten.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images Showcase */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-card rounded-2xl shadow-card overflow-hidden transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src={josephImg} 
                    alt="José - Historia del perdón" 
                    className="w-full h-auto"
                  />
                </div>
                <div className="bg-gold/20 rounded-2xl p-4 text-center transform rotate-2">
                  <p className="font-heading text-gold-dark text-lg">5 Historias</p>
                  <p className="text-sm text-muted-foreground">del Génesis</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-sky/20 rounded-2xl p-4 text-center transform -rotate-2">
                  <p className="font-heading text-sky-dark text-lg">Para colorear</p>
                  <p className="text-sm text-muted-foreground">y reflexionar</p>
                </div>
                <div className="bg-card rounded-2xl shadow-card overflow-hidden transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  <img 
                    src={jonahImg} 
                    alt="Jonás y la ballena" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Features List */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-heading mb-4">
                El primer tomo de una colección que transformará la vida espiritual de tu familia
              </h3>
              <p className="text-muted-foreground text-lg">
                <strong className="text-foreground">Learn the Bible Coloring</strong> nace con el propósito 
                de acercar la Palabra de Dios a los niños de manera clara, visual, creativa y amorosa.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 bg-card rounded-xl p-4 shadow-soft hover:shadow-card transition-shadow"
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-forest/10 rounded-full flex items-center justify-center">
                    <Check className="w-5 h-5 text-forest" />
                  </div>
                  <p className="text-foreground font-medium">{feature}</p>
                </div>
              ))}
            </div>

            <Button variant="cta" size="xl" asChild className="w-full sm:w-auto">
              <a href={HOTMART_LINK} target="_blank" rel="noopener noreferrer">
                <Sparkles className="mr-2" />
                Comprar ahora
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
