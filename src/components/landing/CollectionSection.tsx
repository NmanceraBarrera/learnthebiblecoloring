import { BookOpen, ArrowRight } from "lucide-react";

const upcomingBooks = [
  { title: "Éxodo", description: "Moisés y la liberación de Israel", status: "próximamente" },
  { title: "Reyes y Profetas", description: "David, Salomón y los mensajeros de Dios", status: "próximamente" },
  { title: "Vida de Jesús", description: "Los milagros y enseñanzas del Salvador", status: "próximamente" },
  { title: "Hechos", description: "La iglesia primitiva y los apóstoles", status: "próximamente" }
];

export const CollectionSection = () => {
  return (
    <section className="bg-gradient-to-b from-cream to-card section-padding relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="container-wide relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block bg-teal/10 text-teal px-4 py-2 rounded-full text-sm font-semibold mb-4">
            La Colección
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            Historias para{" "}
            <span className="text-gradient-gold">Colorear y Aprender</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Génesis es solo el comienzo. Estamos desarrollando una colección completa 
            que cubrirá las historias más importantes de toda la Biblia.
          </p>
        </div>

        {/* Current Book Highlight */}
        <div className="bg-card rounded-3xl shadow-card p-8 mb-12 border-2 border-gold/30">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0 w-24 h-24 bg-gradient-gold rounded-2xl flex items-center justify-center">
              <BookOpen className="w-12 h-12 text-primary-foreground" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="inline-block bg-forest/10 text-forest px-3 py-1 rounded-full text-xs font-semibold mb-2">
                ¡DISPONIBLE AHORA!
              </div>
              <h3 className="text-2xl md:text-3xl font-heading mb-2">Génesis</h3>
              <p className="text-muted-foreground">
                La creación, Adán y Eva, Noé, Abraham y José. Las historias fundacionales de la fe.
              </p>
            </div>
            <ArrowRight className="w-8 h-8 text-gold animate-pulse hidden md:block" />
          </div>
        </div>

        {/* Upcoming Books */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {upcomingBooks.map((book, index) => (
            <div 
              key={index}
              className="bg-card/50 rounded-2xl p-6 text-center border border-border hover:border-sky/30 transition-colors group"
            >
              <div className="w-16 h-16 bg-sky/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-sky/20 transition-colors">
                <BookOpen className="w-8 h-8 text-sky-dark" />
              </div>
              <h4 className="font-heading text-lg mb-1">{book.title}</h4>
              <p className="text-muted-foreground text-sm mb-3">{book.description}</p>
              <span className="inline-block bg-muted text-muted-foreground px-3 py-1 rounded-full text-xs uppercase tracking-wide">
                {book.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
