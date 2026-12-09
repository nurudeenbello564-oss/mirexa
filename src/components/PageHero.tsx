import React from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  breadcrumbs,
  eyebrow,
  title,
  description,
  actions,
}) => {
  return (
    <section className="border-b border-white/10 bg-[#0A0A0A] pt-12 pb-14 md:pt-16 md:pb-20">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Clean unboxed typographic breadcrumb trail */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 aod-mono-xs text-[#8E8E8E]">
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={`${crumb.label}-${index}`}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {crumb.href ? (
                <a
                  href={crumb.href}
                  className="hover:text-[#FFA200] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFA200] rounded-sm"
                >
                  {crumb.label}
                </a>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="aod-mono-s text-[#FFA200]">{eyebrow}</p>
            <h1 className="mt-3 text-balance aod-hero-title text-white">{title}</h1>
            {description && (
              <p className="mt-5 max-w-2xl aod-body text-[#B3B3B3]">{description}</p>
            )}
          </div>

          {actions && <div className="flex flex-wrap items-center gap-3 shrink-0">{actions}</div>}
        </div>
      </div>
    </section>
  );
};
