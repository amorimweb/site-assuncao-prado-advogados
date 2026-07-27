import './globals.css';import './contact-link-icons.css';
import './mobile.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Assunção e Prado Advogados | Parauapebas, PA',
  description: 'Escritório de advocacia em Parauapebas, PA — Rua C, 364, Cidade Nova. Atuação cível, empresarial e imobiliária com presença fixa e atendimento discreto.',
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
