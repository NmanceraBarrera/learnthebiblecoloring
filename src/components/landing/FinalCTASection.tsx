import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Download, Shield } from "lucide-react";
import creationImg from "@/assets/creation-illustration.jpeg";

const HOTMART_LINK = "https://pay.hotmart.com/K103047546V?checkoutMode=10&bid=1767909334615";

export const FinalCTASection = () => {
  return (
    <section className="bg-gradient-to-b from-cream via-gold/5 to-cream section-padding relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-sky/20 rounded-full blur-3xl" />
      
      <div className="container-narrow relative z-10">
        <div className="bg-card rounded-3xl shadow-glow p-8 md:p-12 text-center border-2 border-gold/30">
          {/* Image preview */}
          <div className="mb-8">
            <div className="inline-block relative">
              <img 
                src={creationImg} 
                alt="Ebook preview" 
                className="w-48 h-48 object-cover rounded-2xl shadow-card mx-auto"
              />
              <div className="absolute -bottom-4 -right-4 bg-gradient-gold text-primary-foreground rounded-xl px-4 py-2 font-heading text-sm shadow-button">
                PDF Digital
              </div>
            </div>
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
            Comienza hoy a sembrar{" "}
            <span className="text-gradient-gold">fe en tus hijos</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            No dejes pasar esta oportunidad de transformar el tiempo de tus hijos 
            en momentos de aprendizaje bíblico, creatividad y conexión familiar. 
            <strong className="text-foreground"> El mejor regalo que puedes darles es la Palabra de Dios.</strong>
          </p>

          {/* Bible verse */}
          <div className="inline-flex items-center gap-2 bg-gold/10 text-gold-dark px-6 py-3 rounded-full mb-8">
            <Heart className="fill-coral/30 text-coral" size={18} />
            <p className="italic">
              "Instruye al niño en su camino, y aun cuando fuere viejo no se apartará de él"
            </p>
          </div>

          {/* CTA Button */}
          <div className="mb-8">
            <Button variant="hero" size="xl" asChild className="text-xl px-12">
              <a href={HOTMART_LINK} target="_blank" rel="noopener noreferrer">
                <Sparkles className="mr-2" />
                ¡Quiero este Ebook!
              </a>
            </Button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Download className="w-4 h-4 text-forest" />
              Descarga inmediata
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-sky" />
              Compra 100% segura
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-coral" />
              Pago vía Hotmart
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
