import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-dark py-16 px-6 border-t border-primary/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-forest flex items-center justify-center border border-primary">
                <span className="text-primary font-display text-base">
                  VT
                </span>
              </div>
              <span className="font-display text-xl tracking-widest text-primary">
                VILLA TRÉSOR
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm mb-6">
              Especialistas em transformar sonhos em realidade. Parte do
              prestigiado Grupo Eternamente Eventos.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              <Link
                href="https://www.instagram.com/villatresorbrasilia/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.62.074-2.726.331-3.692 1.107-.966.776-1.558 1.611-1.921 2.946-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.074 1.62.331 2.726 1.107 3.692.776.966 1.611 1.558 2.946 1.921 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.62-.074 2.726-.331 3.692-1.107.966-.776 1.558-1.611 1.921-2.946.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.074-1.62-.331-2.726-1.107-3.692-.776-.966-1.611-1.558-2.946-1.921-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold mb-6 text-white uppercase text-sm tracking-widest">
              Navegação
            </h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li>
                <Link href="#inicio" className="hover:text-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#pacotes" className="hover:text-primary transition">
                  Pacotes
                </Link>
              </li>
              <li>
                <Link
                  href="#servicos"
                  className="hover:text-primary transition"
                >
                  Serviços
                </Link>
              </li>
              <li>
                <Link
                  href="#degustacao"
                  className="hover:text-primary transition"
                >
                  Degustação
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-6 text-white uppercase text-sm tracking-widest">
              Contato
            </h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <span className="material-icons text-primary text-sm">
                  phone
                </span>
                (61) 98765-4321
              </li>
              <li className="flex items-center gap-2">
                <span className="material-icons text-primary text-sm">
                  email
                </span>
                contato@villatresor.com.br
              </li>
              <li className="flex items-start gap-2">
                <span className="material-icons text-primary text-sm">
                  place
                </span>
                <span>
                  Ponte Alta Norte, Gama
                  <br />
                  Brasília - DF
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 uppercase tracking-widest gap-4">
          <p>
            &copy; {currentYear} Villa Trésor - Todos os direitos reservados.
          </p>
          <p>Desenvolvido com sofisticação</p>
        </div>
      </div>
    </footer>
  );
}
