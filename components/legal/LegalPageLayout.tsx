import React from 'react';
import { Link } from 'react-router-dom';
import { LEGAL_INFO, LEGAL_LINKS } from '../../constants';
import { useDocumentMeta } from '../../hooks/useDocumentMeta';

interface LegalPageLayoutProps {
  title: string;
  description: string;
  path: string;
  children: React.ReactNode;
}

const LegalPageLayout: React.FC<LegalPageLayoutProps> = ({ title, description, path, children }) => {
  useDocumentMeta(`${title} | Aptura`, description, path);

  return (
    <div className="py-16 sm:py-20 bg-brand-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <Link to="/" className="text-sm font-medium text-brand-primary hover:text-brand-primary-hover">
          &larr; Back to Aptura
        </Link>

        <h1 className="mt-6 text-3xl sm:text-4xl font-bold text-brand-foreground tracking-tight">
          {title}
        </h1>
        <p className="mt-2 text-sm text-brand-muted-text">Last updated: {LEGAL_INFO.lastUpdated}</p>

        <div className="mt-10 space-y-10">
          {children}
        </div>

        <nav aria-label="Legal pages" className="mt-16 pt-8 border-t border-brand-border">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  to={link.href}
                  aria-current={link.href === path ? 'page' : undefined}
                  className={`font-medium ${link.href === path ? 'text-brand-primary' : 'text-brand-muted-text hover:text-brand-foreground'}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
};

interface LegalSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  highlight?: boolean;
}

export const LegalSection: React.FC<LegalSectionProps> = ({ id, title, children, highlight }) => (
  <section
    id={id}
    aria-labelledby={`${id}-heading`}
    className={highlight ? 'rounded-lg border border-brand-border bg-brand-secondary-bg p-6' : undefined}
  >
    <h2 id={`${id}-heading`} className="text-xl sm:text-2xl font-semibold text-brand-foreground">
      {title}
    </h2>
    <div className="mt-3 space-y-3 text-brand-muted-text leading-relaxed">
      {children}
    </div>
  </section>
);

export default LegalPageLayout;
