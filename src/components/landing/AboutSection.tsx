import logo from "@/assets/logo.png";
import { Heart, BookOpen, Star } from "lucide-react";

const values = [
  {
    icon: BookOpen,
    title: "Fidelidad Bíblica",
    description: "Cada historia es fiel al texto bíblico, sin doctrinas inventadas ni interpretaciones confusas"
  },
  {
    icon: Heart,
    title: "Amor por los Niños",
    description: "Diseñamos pensando en cómo los niños aprenden mejor: con creatividad, color y diversión"
  },
  {
    icon: Star,
    title: "Excelencia",
    description: "Ilustraciones profesionales y contenido de calidad que honra la Palabra de Dios"
  }
];

export const AboutSection = () => {
  return (
    <section className="bg-card section-padding">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Logo and Description */}
          <div className="text-center lg:text-left">
            <div className="inline-block mb-8">
              <img 
                src={logo} 
                alt="Learn the Bible Coloring" 
                className="w-48 md:w-64 h-auto drop-shadow-lg mx-auto lg:mx-0"
              />
            </div>
            
            <span className="inline-block bg-gold/10 text-gold-dark px-4 py-2 rounded-full text-sm font-semibold mb-4">
              Sobre Nosotros
            </span>
            
            <h2 className="text-3xl md:text-4xl font-heading mb-6">
              Sembrando fe, un dibujo a la vez
            </h2>
            
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Learn the Bible Coloring</strong> es una marca cristiana 
                dedicada a crear recursos educativos que acercan la Palabra de Dios a los niños 
                de manera creativa, visual y memorable.
              </p>
              <p>
                Creemos que la infancia es el momento perfecto para sembrar semillas de fe 
                que darán fruto para toda la vida. Por eso, cada ilustración, cada historia 
                y cada actividad está diseñada con amor, propósito y excelencia.
              </p>
              <p>
                Nuestro compromiso es ofrecer contenido 100% fiel a las Escrituras, 
                presentado de forma atractiva para que los niños no solo aprendan, 
                sino que amen la Palabra de Dios.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="space-y-6">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-gradient-to-r from-cream to-transparent rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="flex-shrink-0 w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-gold-dark" />
                </div>
                <div>
                  <h3 className="font-heading text-xl mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}

            {/* Mission statement */}
            <div className="bg-gradient-to-r from-sky/10 to-teal/10 rounded-2xl p-6 border-l-4 border-sky">
              <p className="text-lg font-medium italic text-foreground">
                "Nuestra misión es que cada niño conozca las historias de la Biblia, 
                ame a Dios y crezca en fe desde su primera infancia."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
