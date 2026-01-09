import { Smartphone, Tv, Clock, AlertTriangle } from "lucide-react";

const challenges = [
  {
    icon: Smartphone,
    title: "Pantallas sin propósito",
    description: "Los niños pasan horas frente a dispositivos sin contenido que edifique su espíritu"
  },
  {
    icon: Tv,
    title: "Entretenimiento vacío",
    description: "Dibujos y juegos que no enseñan valores ni fortalecen la fe"
  },
  {
    icon: Clock,
    title: "Poco tiempo en familia",
    description: "Las actividades diarias dejan poco espacio para momentos de comunión"
  },
  {
    icon: AlertTriangle,
    title: "Recursos poco atractivos",
    description: "Materiales bíblicos aburridos que no capturan la atención de los niños"
  }
];

export const ChallengeSection = () => {
  return (
    <section className="bg-card section-padding">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-coral/10 text-coral px-4 py-2 rounded-full text-sm font-semibold mb-4">
            El desafío de hoy
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            ¿Te preocupa cómo enseñar la{" "}
            <span className="text-gradient-sky">Biblia</span> a tus hijos?
          </h2>
          <p className="text-lg text-muted-foreground">
            En un mundo lleno de distracciones, encontrar recursos que 
            conecten a los niños con la Palabra de Dios puede ser todo un reto.
          </p>
        </div>

        {/* Challenge Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {challenges.map((challenge, index) => (
            <div 
              key={index}
              className="group bg-cream-dark/50 rounded-2xl p-6 text-center hover:bg-card hover:shadow-card transition-all duration-300 border border-transparent hover:border-coral/20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-coral/10 rounded-2xl mb-4 group-hover:bg-coral/20 transition-colors">
                <challenge.icon className="w-8 h-8 text-coral" />
              </div>
              <h3 className="font-heading text-xl mb-2">{challenge.title}</h3>
              <p className="text-muted-foreground text-sm">{challenge.description}</p>
            </div>
          ))}
        </div>

        {/* Transition text */}
        <div className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-xl text-foreground font-medium">
            Pero hay una solución que transforma el tiempo frente a pantallas en{" "}
            <span className="text-gold-dark font-bold">momentos de fe</span>...
          </p>
        </div>
      </div>
    </section>
  );
};
