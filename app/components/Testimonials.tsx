const testimonials = [
  {
    text: "O Villa Trésor superou todas as nossas expectativas. O atendimento impecável e o cenário deslumbrante tornaram o nosso casamento um verdadeiro conto de fadas.",
    name: "Mariana & Ricardo",
    type: "Casamento",
  },
  {
    text: "Minha festa de 15 anos foi mágica! Cada detalhe da decoração e o buffet estavam perfeitos. Todos os meus convidados ficaram encantados com a sofisticação.",
    name: "Beatriz Oliveira",
    type: "15 Anos",
  },
  {
    text: "Realizamos o evento da nossa empresa e foi um sucesso. A infraestrutura é completa e o ambiente proporciona o networking perfeito para o mercado de luxo.",
    name: "Juliana & André",
    type: "Evento Corporativo",
  },
];

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="py-24 px-6 bg-background-light dark:bg-background-dark/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary font-medium tracking-[0.3em] uppercase mb-4 text-sm">
            Experiências Inesquecíveis
          </h3>
          <h2 className="font-display text-4xl md:text-5xl mb-4 dark:text-white">
            Depoimentos de Clientes
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-2xl shadow-xl border border-slate-100 flex flex-col items-center text-center"
            >
              {/* Stars */}
              <div className="text-primary mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className="material-symbols-outlined text-primary"
                    style={{
                      fontVariationSettings: "'FILL' 1, 'wght' 400",
                    }}
                  >
                    star
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="font-display italic text-lg text-slate-600 mb-8 leading-relaxed">
                &quot;{testimonial.text}&quot;
              </p>

              {/* Author */}
              <div>
                <h4 className="font-bold text-slate-800 uppercase tracking-wider mb-1">
                  {testimonial.name}
                </h4>
                <p className="text-primary text-xs font-semibold uppercase tracking-widest">
                  {testimonial.type}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
