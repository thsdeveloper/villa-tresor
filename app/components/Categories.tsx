"use client";

import { useState } from "react";
import Modal from "./Modal";

interface Category {
  icon: string;
  label: string;
  title: string;
  description: string;
  features: string[];
}

const categories: Category[] = [
  {
    icon: "restaurant",
    label: "Buffet",
    title: "Buffet Completo",
    description:
      "Nossa equipe gastronômica prepara experiências culinárias únicas, com cardápios personalizados que encantam todos os paladares.",
    features: [
      "Entrada com finger foods sofisticados",
      "Pratos principais com opções variadas",
      "Estação de massas ao vivo",
      "Mesa de frios e antepastos",
      "Sobremesas finas e mesa de doces",
      "Open bar com drinks clássicos e autorais",
    ],
  },
  {
    icon: "forum",
    label: "Feedbacks",
    title: "Depoimentos",
    description:
      "A satisfação dos nossos clientes é nossa maior conquista. Confira o que dizem sobre a experiência Villa Trésor.",
    features: [
      "Mais de 500 eventos realizados",
      "98% de satisfação dos clientes",
      "Avaliação 5 estrelas no Google",
      "Indicado por cerimonialistas",
      "Premiado como melhor espaço da região",
      "Clientes que retornam para novos eventos",
    ],
  },
  {
    icon: "church",
    label: "Cerimônia",
    title: "Cerimônia dos Sonhos",
    description:
      "Espaços encantadores para cerimônias religiosas ou civis, com estrutura completa para tornar esse momento ainda mais especial.",
    features: [
      "Altar decorado com flores naturais",
      "Tapete e passarela para entrada",
      "Som ambiente e microfones",
      "Cadeiras decoradas para convidados",
      "Iluminação cênica especial",
      "Espaço coberto ou ao ar livre",
    ],
  },
  {
    icon: "dinner_dining",
    label: "Jantar",
    title: "Jantar de Gala",
    description:
      "Para eventos mais intimistas, oferecemos jantares de gala com serviço à francesa e cardápios exclusivos.",
    features: [
      "Serviço à francesa ou empratado",
      "Cardápio de 3 a 7 tempos",
      "Harmonização com vinhos selecionados",
      "Mesa posta com louças finas",
      "Garçons treinados e uniformizados",
      "Menu personalizado pelo chef",
    ],
  },
  {
    icon: "celebration",
    label: "15 Anos",
    title: "Festa de 15 Anos",
    description:
      "Transformamos o sonho de toda debutante em realidade, com festas temáticas e momentos inesquecíveis.",
    features: [
      "Decoração temática personalizada",
      "Coreografia e valsa com assessoria",
      "DJ e pista de dança iluminada",
      "Cabine de fotos e lembranças",
      "Bolo cenográfico e mesa de doces",
      "Entrada triunfal da debutante",
    ],
  },
  {
    icon: "favorite",
    label: "Casamentos",
    title: "Casamento Perfeito",
    description:
      "O dia mais importante da sua vida merece um cenário à altura. Na Villa Trésor, cada detalhe é pensado para eternizar seu amor.",
    features: [
      "Cerimônia e recepção no mesmo local",
      "Suíte da noiva com camarim completo",
      "Decoração floral personalizada",
      "Assessoria completa no dia",
      "Espaço para até 500 convidados",
      "Pacotes all-inclusive disponíveis",
    ],
  },
];

export default function Categories() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  return (
    <>
      <section className="py-10 md:py-16 bg-white dark:bg-forest-dark border-y border-primary/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-3 md:flex md:justify-center gap-4 md:gap-12 lg:gap-16 py-2 md:py-4">
            {categories.map((category) => (
              <button
                key={category.label}
                onClick={() => setSelectedCategory(category)}
                className="flex flex-col items-center gap-2 md:gap-3 group cursor-pointer"
              >
                <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-primary p-0.5 md:p-1 transition group-hover:scale-110">
                  <div className="w-full h-full rounded-full bg-forest dark:bg-forest/50 flex items-center justify-center">
                    <span className="material-icons text-primary text-xl md:text-2xl">
                      {category.icon}
                    </span>
                  </div>
                </div>
                <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase text-center">
                  {category.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal
        isOpen={selectedCategory !== null}
        onClose={() => setSelectedCategory(null)}
        title={selectedCategory?.title || ""}
        icon={selectedCategory?.icon || ""}
      >
        <div className="space-y-6">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {selectedCategory?.description}
          </p>

          <div>
            <h4 className="font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2">
              <span className="material-icons text-primary text-xl">
                stars
              </span>
              O que oferecemos
            </h4>
            <ul className="space-y-3">
              {selectedCategory?.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-primary text-lg mt-0.5"
                    style={{
                      fontVariationSettings: "'FILL' 1, 'wght' 400",
                    }}
                  >
                    check_circle
                  </span>
                  <span className="text-slate-700 dark:text-slate-200">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Modal>
    </>
  );
}
