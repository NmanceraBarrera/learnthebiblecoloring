import { BookOpen, Palette, MessageCircle, Heart, Users } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: BookOpen,
    title: "Leer",
    description: "Lee la historia bíblica en voz alta con tu hijo o hija, disfrutando cada detalle de la narrativa",
    color: "sky"
  },
  {
    number: "02",
    icon: Palette,
    title: "Colorear",
    description: "Permite que el niño exprese su creatividad coloreando las ilustraciones mientras procesa la historia",
    color: "gold"
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Reflexionar",
    description: "Usa las preguntas de reflexión para conversar sobre la enseñanza bíblica de manera natural",
    color: "teal"
  },
  {
    number: "04",
    icon: Heart,
    title: "Orar",
    description: "Cierra cada sesión con una oración sencilla, agradeciendo a Dios y pidiendo su guía",
    color: "coral"
  },
  {
    number: "05",
    icon: Users,
    title: "Compartir",
    description: "Celebra el aprendizaje en familia, guardando los dibujos y recordando las enseñanzas",
    color: "forest"
  }
];

const colorClasses: Record<string, { bg: string; text: string; line: string }> = {
  sky: { bg: "bg-sky", text: "text-sky-dark", line: "bg-sky/30" },
  gold: { bg: "bg-gold", text: "text-gold-dark", line: "bg-gold/30" },
  teal: { bg: "bg-teal", text: "text-teal", line: "bg-teal/30" },
  coral: { bg: "bg-coral", text: "text-coral", line: "bg-coral/30" },
  forest: { bg: "bg-forest", text: "text-forest", line: "bg-forest/30" }
};

export const HowToUseSection = () => {
  return (
    <section className="bg-gradient-to-b from-cream to-card section-padding">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-coral/10 text-coral px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Cómo usarlo
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            5 pasos para{" "}
            <span className="text-gradient-gold">transformar</span> tu tiempo en familia
          </h2>
          <p className="text-lg text-muted-foreground">
            Una metodología sencilla para aprovechar al máximo cada historia 
            y crear momentos de conexión espiritual con tus hijos
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Connection line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky via-gold to-forest transform md:-translate-x-1/2 hidden sm:block" />

          <div className="space-y-8">
            {steps.map((step, index) => {
              const colors = colorClasses[step.color];
              const isEven = index % 2 === 0;
              
              return (
                <div 
                  key={index}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 ${
                    isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                    <div className={`bg-card rounded-2xl p-6 shadow-card inline-block ${isEven ? 'sm:ml-auto' : ''}`}>
                      <div className={`inline-flex items-center gap-2 ${colors.text} font-heading text-sm mb-2`}>
                        <span className="text-2xl font-bold opacity-30">{step.number}</span>
                        <span className="font-bold text-lg">{step.title}</span>
                      </div>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>

                  {/* Icon Circle */}
                  <div className={`relative z-10 flex-shrink-0 w-16 h-16 ${colors.bg} rounded-full flex items-center justify-center shadow-soft`}>
                    <step.icon className="w-7 h-7 text-primary-foreground" />
                  </div>

                  {/* Empty space for opposite side */}
                  <div className="flex-1 hidden sm:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
