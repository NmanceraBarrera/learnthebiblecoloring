import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    role: "Madre de 3 niños",
    content: "Mis hijos esperan cada noche el momento de colorear y escuchar las historias de la Biblia. Ha transformado nuestros devocionales familiares.",
    rating: 5
  },
  {
    name: "Pastor Carlos Mendoza",
    role: "Líder de Escuela Dominical",
    content: "Excelente recurso para nuestras clases. Las ilustraciones son hermosas y los niños se mantienen atentos mientras aprenden la Palabra de Dios.",
    rating: 5
  },
  {
    name: "Ana Martínez",
    role: "Abuela y educadora",
    content: "Compré el ebook para mis nietos y ahora es nuestra actividad favorita los fines de semana. Las reflexiones nos ayudan a conversar sobre la fe.",
    rating: 5
  },
  {
    name: "Roberto Sánchez",
    role: "Padre homeschooler",
    content: "Integré este ebook a nuestro curriculum de educación en casa. Perfecto para enseñar valores bíblicos de forma creativa y memorable.",
    rating: 5
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="bg-card section-padding">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-coral/10 text-coral px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            Lo que dicen las{" "}
            <span className="text-gradient-gold">familias</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Padres, maestros y familias que ya están disfrutando este recurso 
            para enseñar la Biblia a sus niños
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-cream to-card rounded-2xl p-6 md:p-8 shadow-soft hover:shadow-card transition-shadow"
            >
              {/* Quote icon */}
              <Quote className="w-10 h-10 text-gold/30 mb-4" />
              
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-foreground text-lg mb-6 italic">
                "{testimonial.content}"
              </p>
              
              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center text-primary-foreground font-heading text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="font-heading text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
