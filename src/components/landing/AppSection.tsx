import { Gamepad2, Trophy, Brain, Sparkles } from "lucide-react";

export const AppSection = () => {
  return (
    <section className="bg-gradient-to-r from-sky-dark via-sky to-teal section-padding text-secondary-foreground relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-secondary-foreground rounded-full" />
        <div className="absolute bottom-10 right-10 w-24 h-24 border-4 border-secondary-foreground rounded-lg rotate-45" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-4 border-secondary-foreground rounded-full" />
      </div>

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block bg-secondary-foreground/20 text-secondary-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
              🚀 Próximamente
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading mb-6">
              App ABCD
            </h2>
            
            <p className="text-xl mb-2 font-heading text-gold-light">
              Aprendiendo Biblia Con Dios
            </p>
            
            <p className="text-lg opacity-90 mb-8">
              Estamos desarrollando una aplicación interactiva que llevará el aprendizaje 
              bíblico al siguiente nivel. Juegos, trivias, recompensas y actividades 
              que harán que tus hijos amen aprender la Palabra de Dios.
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-secondary-foreground/10 rounded-xl p-4 flex items-start gap-3">
                <Gamepad2 className="w-6 h-6 flex-shrink-0" />
                <div>
                  <h4 className="font-heading">Juegos Interactivos</h4>
                  <p className="text-sm opacity-80">Aprendizaje a través del juego</p>
                </div>
              </div>
              <div className="bg-secondary-foreground/10 rounded-xl p-4 flex items-start gap-3">
                <Brain className="w-6 h-6 flex-shrink-0" />
                <div>
                  <h4 className="font-heading">Trivias Bíblicas</h4>
                  <p className="text-sm opacity-80">Pon a prueba tu conocimiento</p>
                </div>
              </div>
              <div className="bg-secondary-foreground/10 rounded-xl p-4 flex items-start gap-3">
                <Trophy className="w-6 h-6 flex-shrink-0" />
                <div>
                  <h4 className="font-heading">Recompensas</h4>
                  <p className="text-sm opacity-80">Logros y premios virtuales</p>
                </div>
              </div>
              <div className="bg-secondary-foreground/10 rounded-xl p-4 flex items-start gap-3">
                <Sparkles className="w-6 h-6 flex-shrink-0" />
                <div>
                  <h4 className="font-heading">Actividades</h4>
                  <p className="text-sm opacity-80">Dinámicas creativas diarias</p>
                </div>
              </div>
            </div>
          </div>

          {/* Phone Mockup Placeholder */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-64 h-[500px] bg-gradient-to-b from-secondary-foreground/20 to-secondary-foreground/10 rounded-[3rem] border-4 border-secondary-foreground/30 flex items-center justify-center">
                <div className="text-center px-6">
                  <div className="w-20 h-20 bg-gold rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-heading text-primary-foreground">A</span>
                  </div>
                  <p className="font-heading text-2xl mb-2">ABCD</p>
                  <p className="text-sm opacity-80">Aprendiendo Biblia Con Dios</p>
                  <div className="mt-6 bg-secondary-foreground/20 rounded-full px-4 py-2 text-sm">
                    En desarrollo...
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-gold rounded-xl flex items-center justify-center animate-bounce-gentle">
                ⭐
              </div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-coral rounded-xl flex items-center justify-center animate-bounce-gentle" style={{ animationDelay: "0.5s" }}>
                🎮
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
