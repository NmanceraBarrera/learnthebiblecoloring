import { Button } from "@/components/ui/button";
import { Heart, GraduationCap, Church, Home, Sparkles } from "lucide-react";

const HOTMART_LINK = "https://pay.hotmart.com/K103047546V?checkoutMode=10&bid=1767909334615";

const audiences = [
  {
    icon: Heart,
    title: "Padres y Madres",
    description: "Que desean enseñar la Biblia a sus hijos de forma significativa y memorable",
    color: "coral"
  },
  {
    icon: Home,
    title: "Abuelos",
    description: "Que quieren transmitir la fe a sus nietos con actividades especiales",
    color: "gold"
  },
  {
    icon: GraduationCap,
    title: "Maestros Cristianos",
    description: "Que buscan recursos creativos para sus clases de educación bíblica",
    color: "sky"
  },
  {
    icon: Church,
    title: "Escuelas Dominicales",
    description: "Que necesitan material atractivo para conectar a los niños con la Palabra",
    color: "teal"
  }
];

const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  coral: { bg: "bg-coral/10", text: "text-coral", border: "border-coral/30" },
  gold: { bg: "bg-gold/10", text: "text-gold-dark", border: "border-gold/30" },
  sky: { bg: "bg-sky/10", text: "text-sky-dark", border: "border-sky/30" },
  teal: { bg: "bg-teal/10", text: "text-teal", border: "border-teal/30" }
};

export const AudienceSection = () => {
  return (
    <section className="bg-card section-padding">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-sky/10 text-sky-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ¿Para quién es?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            Perfecto para quienes quieren{" "}
            <span className="text-gradient-gold">sembrar fe</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Este ebook es ideal para cualquier persona que desee compartir 
            la Palabra de Dios con los niños de forma creativa y amorosa
          </p>
        </div>

        {/* Audience Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {audiences.map((audience, index) => {
            const colors = colorClasses[audience.color];
            return (
              <div 
                key={index}
                className={`bg-card rounded-2xl p-6 text-center border-2 ${colors.border} hover:shadow-card transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${colors.bg} rounded-full mb-4`}>
                  <audience.icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <h3 className="font-heading text-xl mb-2">{audience.title}</h3>
                <p className="text-muted-foreground text-sm">{audience.description}</p>
              </div>
            );
          })}
        </div>

        {/* Age recommendation */}
        <div className="bg-gradient-to-r from-cream to-cream-dark rounded-3xl p-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gold/10 text-gold-dark px-4 py-2 rounded-full mb-4">
            <span className="text-2xl">👶</span>
            <span className="font-semibold">Edad recomendada: 3 a 10 años</span>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            Diseñado especialmente para niños en etapa preescolar y primaria, 
            con ilustraciones simples y textos comprensibles para diferentes niveles de lectura
          </p>
          <Button variant="cta" size="lg" asChild>
            <a href={HOTMART_LINK} target="_blank" rel="noopener noreferrer">
              <Sparkles className="mr-2" />
              Acceso inmediato en Hotmart
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
