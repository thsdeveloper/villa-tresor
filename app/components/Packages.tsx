import Link from "next/link";

const packages = [
  {
    icon: "restaurant_menu",
    title: "Buffet & Gastronomia",
    items: [
      "Buffet completo com finger foods e jantar",
      "Ilhas gastronômicas temáticas",
      "Sobremesas finas e mesa de café",
      "Open bar de drinks clássicos",
      "Degustação prévia para escolha do menu",
    ],
  },
  {
    icon: "castle",
    title: "Estrutura & Espaço",
    items: [
      "Decoração sofisticada e mobiliário luxo",
      "Suíte da noiva com camarim privativo",
      "Som e Iluminação cênica profissional",
      "Ambientes climatizados e gerador próprio",
      "Estacionamento privativo e pavimentado",
    ],
  },
  {
    icon: "verified_user",
    title: "Serviços Exclusivos",
    items: [
      "Equipe de garçons e coordenadores",
      "Segurança privada e recepcionistas",
      "Assessoria do Grupo Eternamente",
      "Equipe de limpeza e manutenção constante",
      "Serviço de Valet opcional",
    ],
  },
];

export default function Packages() {
  return (
    <section id="pacotes" className="py-24 px-6 bg-forest-dark text-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h3 className="text-primary font-medium tracking-[0.3em] uppercase mb-4 text-sm">
            Experiência Completa
          </h3>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Nossos Pacotes Villa Trésor
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className="bg-forest p-10 rounded-2xl border border-primary/20 shadow-2xl"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <span
                  className="material-symbols-outlined text-primary text-3xl"
                  style={{
                    fontVariationSettings: "'FILL' 1, 'wght' 400",
                  }}
                >
                  {pkg.icon}
                </span>
              </div>
              <h4 className="font-display text-2xl text-primary mb-8 border-b border-primary/20 pb-4">
                {pkg.title}
              </h4>
              <ul className="space-y-5">
                {pkg.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span
                      className="material-symbols-outlined text-primary text-xl"
                      style={{
                        fontVariationSettings: "'FILL' 1, 'wght' 400",
                      }}
                    >
                      check_circle
                    </span>
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="#degustacao"
            className="inline-block bg-primary text-white px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl shadow-primary/30"
          >
            SOLICITAR ORÇAMENTO PERSONALIZADO
          </Link>
          <p className="mt-6 text-slate-400 text-sm italic font-light">
            Projetamos seu evento de acordo com a sua necessidade.
          </p>
        </div>
      </div>
    </section>
  );
}
