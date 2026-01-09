import { Heart } from "lucide-react";
import logo from "@/assets/logo.png";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground section-padding">
      <div className="container-wide">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <img 
            src={logo} 
            alt="Learn the Bible Coloring" 
            className="w-32 h-auto mb-6 opacity-90"
          />
          
          {/* Brand name */}
          <h3 className="font-heading text-2xl mb-4">
            Learn the Bible Coloring
          </h3>
          
          {/* Tagline */}
          <p className="text-primary-foreground/80 max-w-md mb-6">
            Sembrando fe en los niños, un dibujo a la vez. 
            Recursos cristianos para familias que aman la Palabra de Dios.
          </p>
          
          {/* Contact */}
          <div className="mb-8">
            <a 
              href="mailto:learthebiblecoloring@gmail.com"
              className="text-gold hover:text-gold-light transition-colors"
            >
              learthebiblecoloring@gmail.com
            </a>
          </div>

          {/* Bible verse */}
          <div className="bg-primary-foreground/10 rounded-2xl px-6 py-4 mb-8 max-w-lg">
            <p className="italic text-primary-foreground/90">
              "Y estas palabras que yo te mando hoy, estarán sobre tu corazón; 
              y las repetirás a tus hijos..."
            </p>
            <p className="text-sm text-primary-foreground/60 mt-2">
              — Deuteronomio 6:6-7
            </p>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-primary-foreground/20 mb-6" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 text-sm text-primary-foreground/60">
            <p>© {new Date().getFullYear()} Learn the Bible Coloring.</p>
            <span className="hidden sm:inline">•</span>
            <p className="flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-coral fill-coral" /> para la gloria de Dios
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
