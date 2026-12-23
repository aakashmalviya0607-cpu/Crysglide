import React from 'react';
import { AppView } from '../data/product';
import {
  getPolicyDocument,
  POLICY_DOCUMENTS,
  PolicySlug,
  SUPPORT_EMAIL,
} from '../data/policies';

interface PolicyPageProps {
  slug: PolicySlug;
  onSelectPolicy: (slug: PolicySlug) => void;
  onNavigate: (view: AppView, sectionId?: string) => void;
}

function renderPolicyText(text: string): React.ReactNode {
  const tokenRegex = /(ripkart\.in@gmail\.com|https:\/\/privacy\.shopify\.com\/en)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part === SUPPORT_EMAIL) {
      return (
        <a
          key={idx}
          href={`mailto:${SUPPORT_EMAIL}`}
          className="font-semibold text-cobalt-600 hover:text-pine-950 underline underline-offset-4 transition-colors"
        >
          {SUPPORT_EMAIL}
        </a>
      );
    }
    if (part === 'https://privacy.shopify.com/en') {
      return (
        <a
          key={idx}
          href="https://privacy.shopify.com/en"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-cobalt-600 hover:text-pine-950 underline underline-offset-4 transition-colors"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const PolicyPage: React.FC<PolicyPageProps> = ({
  slug,
  onSelectPolicy,
  onNavigate,
}) => {
  const doc = getPolicyDocument(slug);

  return (
    <main className="flex-1 bg-cobalt-50">
      {/* Breadcrumb + Header Band */}
      <section className="bg-gradient-to-br from-cobalt-100/70 via-surface to-mint-100/50 border-b border-border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 lg:py-14 flex flex-col gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-ink-subtle"
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('storefront', 'top');
              }}
              className="hover:text-cobalt-600 transition-colors"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-ink font-medium">{doc.navLabel}</span>
          </nav>

          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold text-cobalt-600 tracking-wide">
              {doc.kicker}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-pine-950 text-balance">
              {doc.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Sidebar Nav + Readable Policy Body */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-3 lg:sticky lg:top-28">
            <nav
              aria-label="Store policies"
              className="bg-surface border border-border-hairline rounded-xl p-2 flex lg:flex-col gap-1 overflow-x-auto"
            >
              {POLICY_DOCUMENTS.map((item) => {
                const active = item.slug === doc.slug;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => onSelectPolicy(item.slug)}
                    aria-current={active ? 'page' : undefined}
                    className={`text-left px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-cobalt-600 text-white font-semibold'
                        : 'text-ink-muted hover:bg-cobalt-50 hover:text-pine-950'
                    }`}
                  >
                    {item.navLabel}
                  </button>
                );
              })}
            </nav>
          </aside>

          <article className="lg:col-span-9 bg-surface border border-border-hairline rounded-xl p-6 sm:p-10 flex flex-col gap-8">
            {doc.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-pine-950 tracking-[-0.015em] flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-5 rounded-full bg-cobalt-600 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{section.heading}</span>
                </h2>
                <div className="flex flex-col gap-3">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15px] text-ink-muted leading-relaxed max-w-prose"
                    >
                      {renderPolicyText(paragraph)}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            <div className="pt-6 border-t border-border-hairline flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-ink-muted">
                <span
                  className="material-symbols-outlined text-[18px] text-leaf-600"
                  aria-hidden="true"
                >
                  mail
                </span>
                <span>
                  Questions? Email{' '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="font-semibold text-cobalt-600 hover:text-pine-950 underline underline-offset-4"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('storefront', 'products')}
                className="px-5 py-2.5 rounded-md bg-cobalt-600 text-white text-xs font-semibold hover:bg-cobalt-700 transition-colors whitespace-nowrap"
              >
                Back to shop
              </button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
};
