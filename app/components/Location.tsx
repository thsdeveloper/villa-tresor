import Link from "next/link";

export default function Location() {
  return (
    <section id="localizacao" className="py-24 px-6 dark:bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Map */}
          <div className="w-full md:w-1/2 h-[450px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-forest relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.787680789793!2d-48.0673418!3d-15.9724119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a2d6c141e5445%3A0xc0693f412958348!2sVilla%20Tr%C3%A9sor!5e0!3m2!1spt-BR!2sbr!4v1715600000000!5m2!1spt-BR!2sbr"
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
              loading="lazy"
              allowFullScreen
              title="Localização Villa Trésor"
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2">
            <h2 className="font-display text-4xl mb-6">
              Encontre a Felicidade
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-lg mb-8 leading-relaxed">
              Localizada na região da Ponte Alta, a Villa Trésor oferece a
              tranquilidade do campo com toda a infraestrutura e acesso fácil da
              capital federal.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="material-icons text-primary mt-1">
                  directions_car
                </span>
                <div>
                  <h4 className="font-bold">Acesso Fácil</h4>
                  <p className="text-sm text-slate-500">
                    Amplo estacionamento interno para convidados.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="material-icons text-primary mt-1">
                  security
                </span>
                <div>
                  <h4 className="font-bold">Segurança e Conforto</h4>
                  <p className="text-sm text-slate-500">
                    Ambiente monitorado e climatizado.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <Link
                href="https://maps.app.goo.gl/your-map-link"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
              >
                ABRIR NO GOOGLE MAPS
                <span className="material-icons">open_in_new</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
