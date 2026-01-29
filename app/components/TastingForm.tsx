"use client";

import { useState } from "react";

export default function TastingForm() {
  const [formData, setFormData] = useState({
    name: "",
    whatsapp: "",
    eventDate: "",
    eventType: "Casamento",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission - replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // WhatsApp redirect with form data
    const message = encodeURIComponent(
      `Olá! Gostaria de agendar uma visita na Villa Trésor.\n\nNome: ${formData.name}\nWhatsApp: ${formData.whatsapp}\nData do Evento: ${formData.eventDate}\nTipo: ${formData.eventType}`
    );
    window.open(`https://wa.me/5561987654321?text=${message}`, "_blank");

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="degustacao"
      className="py-24 bg-forest text-white relative overflow-hidden"
    >
      {/* Decorative SVG */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <svg className="h-full w-full" viewBox="0 0 100 100">
          <path d="M0 100 Q 50 0 100 100" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            Agende uma Degustação
          </h2>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            Sinta o sabor da Villa Trésor. Realizamos noites especiais de
            degustação para que você conheça nosso padrão de excelência
            gastronômica.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center border border-primary shrink-0">
                <span className="material-icons text-primary">
                  calendar_today
                </span>
              </div>
              <div>
                <h4 className="font-bold">Próxima Data</h4>
                <p className="text-slate-400">
                  Consulte o calendário de eventos privado.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center border border-primary shrink-0">
                <span className="material-icons text-primary">location_on</span>
              </div>
              <div>
                <h4 className="font-bold">Local</h4>
                <p className="text-slate-400">Ponte Alta, Brasília - DF</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl text-slate-800">
          {submitted ? (
            <div className="text-center py-8">
              <span className="material-icons text-6xl text-green-500 mb-4">
                check_circle
              </span>
              <h3 className="text-2xl font-bold mb-2">Enviado com sucesso!</h3>
              <p className="text-slate-600">
                Em breve entraremos em contato para confirmar sua visita.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary p-3 outline-none transition"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(61) 99999-9999"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary p-3 outline-none transition"
                    value={formData.whatsapp}
                    onChange={(e) =>
                      setFormData({ ...formData, whatsapp: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Data do Evento
                  </label>
                  <input
                    type="date"
                    required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary p-3 outline-none transition"
                    value={formData.eventDate}
                    onChange={(e) =>
                      setFormData({ ...formData, eventDate: e.target.value })
                    }
                  />
                </div>

                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Tipo de Evento
                  </label>
                  <select
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary p-3 outline-none transition"
                    value={formData.eventType}
                    onChange={(e) =>
                      setFormData({ ...formData, eventType: e.target.value })
                    }
                  >
                    <option>Casamento</option>
                    <option>15 Anos</option>
                    <option>Corporativo</option>
                    <option>Outros</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition shadow-lg mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "ENVIANDO..." : "SOLICITAR CONVITE"}
              </button>

              <p className="text-[10px] text-center text-slate-400 uppercase mt-4 tracking-tight">
                Ao enviar, você concorda com o contato de nossos consultores.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
