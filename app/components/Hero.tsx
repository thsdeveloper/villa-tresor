import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 hero-gradient" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h3 className="text-primary font-medium tracking-[0.3em] uppercase mb-4 animate-fade-in text-sm md:text-base">
          Grupo Eternamente Eventos
        </h3>
        <h1 className="font-display text-4xl md:text-5xl lg:text-7xl text-white mb-6 leading-tight">
          Realize seu Sonho na Villa Trésor
        </h1>
        <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          O cenário perfeito em Brasília para celebrações inesquecíveis.
          Elegância, sofisticação e momentos eternos.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#degustacao"
            className="bg-forest hover:bg-forest-dark text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-lg shadow-forest/30 border border-primary/30"
          >
            AGENDAR VISITA
          </Link>
          <Link
            href="#pacotes"
            className="bg-forest-dark/50 backdrop-blur-md text-white border border-forest px-10 py-4 rounded-full font-bold text-lg hover:bg-forest/70 transition-all"
          >
            VER PACOTES
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <span className="material-icons text-primary text-3xl">
          keyboard_arrow_down
        </span>
      </div>
    </section>
  );
}
