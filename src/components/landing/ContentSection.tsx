import { Globe, Users, Ship, Star, Heart } from "lucide-react";

const stories = [
  {
    icon: Globe,
    title: "La Creación del Mundo",
    description: "Dios creó todo lo que existe con su palabra poderosa",
    color: "sky"
  },
  {
    icon: Users,
    title: "Adán y Eva",
    description: "El jardín del Edén y el amor de Dios por la humanidad",
    color: "forest"
  },
  {
    icon: Ship,
    title: "Noé y el Arca",
    description: "La obediencia y la promesa del arcoíris",
    color: "teal"
  },
  {
    icon: Star,
    title: "Abraham y la Fe",
    description: "Creer en las promesas de Dios aunque parezcan imposibles",
    color: "gold"
  },
  {
    icon: Heart,
    title: "José y el Perdón",
    description: "Perdonar a quienes nos han hecho daño y confiar en el plan de Dios",
    color: "coral"
  }
];

const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
  sky: { bg: "bg-sky/10", text: "text-sky-dark", border: "border-sky/30" },
  forest: { bg: "bg-forest/10", text: "text-forest", border: "border-forest/30" },
  teal: { bg: "bg-teal/10", text: "text-teal", border: "border-teal/30" },
  gold: { bg: "bg-gold/10", text: "text-gold-dark", border: "border-gold/30" },
  coral: { bg: "bg-coral/10", text: "text-coral", border: "border-coral/30" }
};

export const ContentSection = () => {
  return (
    <section className="bg-card section-padding">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-gold/10 text-gold-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Contenido del Ebook
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            Qué incluye{" "}
            <span className="text-gradient-gold">Génesis</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            5 historias bíblicas fundamentales narradas con amor, 
            acompañadas de ilustraciones para colorear y actividades creativas
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {stories.map((story, index) => {
            const colors = colorClasses[story.color];
            return (
              <div 
                key={index}
                className={`relative group bg-card rounded-2xl p-6 text-center border-2 ${colors.border} hover:shadow-card transition-all duration-300 hover:-translate-y-2`}
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 ${colors.bg} rounded-2xl mb-4`}>
                  <story.icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <h3 className="font-heading text-lg mb-2">{story.title}</h3>
                <p className="text-muted-foreground text-sm">{story.description}</p>
                
                {/* Number badge */}
                <div className={`absolute -top-3 -right-3 w-8 h-8 ${colors.bg} rounded-full flex items-center justify-center font-heading ${colors.text} border-2 ${colors.border}`}>
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional content */}
        <div className="mt-12 bg-gradient-to-r from-cream to-cream-dark rounded-3xl p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-heading text-gold mb-2">📖</div>
              <h4 className="font-heading text-xl mb-2">Historias Narradas</h4>
              <p className="text-muted-foreground text-sm">Lenguaje sencillo y fiel al texto bíblico</p>
            </div>
            <div>
              <div className="text-4xl font-heading text-sky mb-2">🎨</div>
              <h4 className="font-heading text-xl mb-2">Ilustraciones</h4>
              <p className="text-muted-foreground text-sm">Diseños únicos listos para colorear</p>
            </div>
            <div>
              <div className="text-4xl font-heading text-coral mb-2">✨</div>
              <h4 className="font-heading text-xl mb-2">Actividades</h4>
              <p className="text-muted-foreground text-sm">Reflexiones y espacios para orar en familia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
