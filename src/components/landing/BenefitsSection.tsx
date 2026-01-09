import { Heart, Brain, Users, Sparkles } from "lucide-react";

const benefitCategories = [
  {
    icon: Sparkles,
    category: "Espirituales",
    color: "gold",
    benefits: [
      "Siembra la fe desde la infancia",
      "Conecta a los niños con la Palabra de Dios",
      "Enseña principios bíblicos de forma memorable",
      "Fomenta una relación personal con Dios"
    ]
  },
  {
    icon: Heart,
    category: "Emocionales",
    color: "coral",
    benefits: [
      "Desarrolla valores como el perdón y la gratitud",
      "Fortalece la autoestima basada en el amor de Dios",
      "Crea recuerdos positivos asociados a la Biblia",
      "Reduce la ansiedad a través de la reflexión"
    ]
  },
  {
    icon: Brain,
    category: "Educativos",
    color: "sky",
    benefits: [
      "Estimula la creatividad e imaginación",
      "Mejora la motricidad fina al colorear",
      "Desarrolla la comprensión lectora",
      "Fomenta el pensamiento reflexivo"
    ]
  },
  {
    icon: Users,
    category: "Familiares",
    color: "teal",
    benefits: [
      "Une a la familia alrededor de la Palabra",
      "Crea momentos de calidad sin pantallas",
      "Facilita conversaciones sobre la fe",
      "Establece tradiciones espirituales en el hogar"
    ]
  }
];

const colorClasses: Record<string, { bg: string; text: string; gradient: string }> = {
  gold: { bg: "bg-gold/10", text: "text-gold-dark", gradient: "from-gold/20 to-transparent" },
  coral: { bg: "bg-coral/10", text: "text-coral", gradient: "from-coral/20 to-transparent" },
  sky: { bg: "bg-sky/10", text: "text-sky-dark", gradient: "from-sky/20 to-transparent" },
  teal: { bg: "bg-teal/10", text: "text-teal", gradient: "from-teal/20 to-transparent" }
};

export const BenefitsSection = () => {
  return (
    <section className="bg-gradient-to-b from-cream to-card section-padding relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-card to-transparent" />
      
      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block bg-teal/10 text-teal px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Beneficios
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            Más que un libro para{" "}
            <span className="text-gradient-sky">colorear</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Este ebook transforma el tiempo de actividad en momentos de crecimiento 
            espiritual, emocional y educativo para toda la familia
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {benefitCategories.map((category, index) => {
            const colors = colorClasses[category.color];
            return (
              <div 
                key={index}
                className={`relative bg-card rounded-3xl p-8 shadow-card overflow-hidden group hover:shadow-glow transition-shadow duration-300`}
              >
                {/* Background gradient */}
                <div className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${colors.gradient}`} />
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-14 h-14 ${colors.bg} rounded-2xl flex items-center justify-center`}>
                      <category.icon className={`w-7 h-7 ${colors.text}`} />
                    </div>
                    <h3 className="text-2xl font-heading">Beneficios {category.category}</h3>
                  </div>

                  {/* Benefits list */}
                  <ul className="space-y-3">
                    {category.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className={`w-2 h-2 ${colors.bg.replace('/10', '')} rounded-full mt-2 flex-shrink-0`} />
                        <span className="text-muted-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
