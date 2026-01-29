"use client";

import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: string;
  children: React.ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  icon,
  children,
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white dark:bg-forest rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-100 dark:bg-forest-dark flex items-center justify-center hover:bg-slate-200 dark:hover:bg-forest transition"
          aria-label="Fechar"
        >
          <span className="material-icons text-slate-600 dark:text-white">
            close
          </span>
        </button>

        {/* Header */}
        <div className="pt-8 pb-6 px-8 border-b border-slate-100 dark:border-primary/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
              <span className="material-icons text-primary text-3xl">
                {icon}
              </span>
            </div>
            <h3 className="font-display text-2xl md:text-3xl text-slate-800 dark:text-white">
              {title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-8">{children}</div>

        {/* Footer */}
        <div className="px-8 pb-8">
          <a
            href="#degustacao"
            onClick={onClose}
            className="block w-full bg-primary text-white text-center font-bold py-4 rounded-xl hover:bg-primary/90 transition"
          >
            AGENDAR VISITA
          </a>
        </div>
      </div>
    </div>
  );
}
