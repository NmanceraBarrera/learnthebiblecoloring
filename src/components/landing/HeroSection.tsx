import { Button } from "@/components/ui/button";
import { Sparkles, BookOpen, Heart } from "lucide-react";
import logo from "@/assets/logo.png";
import creationImg from "@/assets/creation-illustration.jpeg";
import { FacebookEvents } from "@/lib/facebook-pixel";

const HOTMART_LINK = "https://pay.hotmart.com/K103047546V?checkoutMode=10&bid=1767909334615";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-gold/20 rounded-full blur-2xl animate-float" />
      <div className="absolute top-40 right-20 w-32 h-32 bg-sky/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-teal/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "2s" }} />
      
      {/* Stars decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <Sparkles 
            key={i} 
            className="absolute text-gold/40 animate-pulse-slow" 
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.3}s`,
              fontSize: `${12 + Math.random() * 16}px`
            }}
            size={16 + Math.random() * 16}
          />
        ))}
      </div>

      <div className="container-wide section-padding relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            {/* Logo */}
            <div className="flex justify-center lg:justify-start mb-8">
              <img 
                src={logo} 
                alt="Learn the Bible Coloring" 
                className="w-48 md:w-64 h-auto drop-shadow-lg animate-bounce-gentle"
              />
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-2 text-gold-dark">
              <BookOpen size={18} />
              <span className="text-sm font-semibold">Colección Génesis</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading leading-tight">
              Siembra la{" "}
              <span className="text-gradient-gold">Palabra de Dios</span>
              <br />
              en el corazón de tus hijos
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Historias bíblicas ilustradas para colorear, aprender y crecer en fe como familia
            </p>

            {/* Bible Quote */}
            <div className="flex items-center justify-center lg:justify-start gap-3 text-forest italic">
              <Heart className="text-coral fill-coral/30" size={20} />
              <p className="text-base md:text-lg">
                "Instruye al niño en su camino..." — Proverbios 22:6
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button 
                variant="hero" 
                size="xl" 
                asChild
              >
                <a 
                  href={HOTMART_LINK} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  onClick={() => {
                    // Rastrea el clic en el botón de compra
                    FacebookEvents.trackButtonClick("Quiero este Ebook");
                    FacebookEvents.trackInitiateCheckout();
                  }}
                >
                  <Sparkles className="mr-2" />
                  ¡Quiero este Ebook!
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById('contenido')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver contenido
              </Button>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 pt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-forest rounded-full" />
                Descarga inmediata
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-sky rounded-full" />
                Formato PDF
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-gold rounded-full" />
                Compra segura
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative">
            <div className="relative">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/30 to-sky/30 rounded-3xl blur-3xl scale-95" />
              
              {/* Main Image */}
              <div className="relative bg-card rounded-3xl shadow-card overflow-hidden border-4 border-gold/20 transform hover:scale-[1.02] transition-transform duration-500">
                <img 
                  src={creationImg} 
                  alt="La Creación - Ilustración del ebook" 
                  className="w-full h-auto object-cover"
                />
                
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-gradient-gold text-primary-foreground rounded-2xl px-6 py-3 shadow-button font-heading text-lg transform rotate-3 animate-wiggle">
                  📖 Génesis
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};
