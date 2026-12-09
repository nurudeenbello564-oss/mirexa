import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { RESOURCE_DOCUMENTS } from '../data/catalog';
import { PageHero } from './PageHero';

interface ResourcePageProps {
  resourceId: string;
}

export const ResourcePage: React.FC<ResourcePageProps> = ({ resourceId }) => {
  const doc = RESOURCE_DOCUMENTS[resourceId] || RESOURCE_DOCUMENTS.guidelines;

  return (
    <div className="bg-[#121212] text-white">
      <PageHero
        breadcrumbs={[
          { label: 'Home', href: '#/' },
          { label: doc.kicker },
          { label: doc.title },
        ]}
        eyebrow={doc.kicker}
        title={doc.title}
        actions={
          <a href="#/books" className="zenvora-btn zenvora-btn-outline min-h-[44px] px-5 py-3">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Explore Catalog</span>
          </a>
        }
      />

      <section className="border-b border-white/10 bg-[#121212] py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7 space-y-6">
              {doc.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="aod-body text-[#D4D4D4] leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href="#/contact"
                  className="zenvora-btn zenvora-btn-primary min-h-[44px] px-6 py-3"
                >
                  <span>Contact Our Desk</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#/team"
                  className="zenvora-btn zenvora-btn-outline min-h-[44px] px-6 py-3"
                >
                  <span>Meet the Team</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-md border border-white/10 bg-[#181818] p-6 sm:p-8 space-y-5">
                <p className="aod-mono-xs text-[#FFA200]">Reference Details</p>
                <dl className="divide-y divide-white/10 border-t border-white/10">
                  {doc.details.map((item) => (
                    <div key={item.label} className="py-4 flex flex-col gap-1">
                      <dt className="aod-mono-xs text-[#8E8E8E]">{item.label}</dt>
                      <dd className="aod-small-body text-white">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
