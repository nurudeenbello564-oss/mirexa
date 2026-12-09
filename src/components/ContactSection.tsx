import React from 'react';

const CONTACT_DESKS = [
  {
    label: 'GENERAL INQUIRIES',
    description: 'For general inquiries about Mirexa Group and our authors, reach out to us at',
    email: 'info@mirexagroup.com',
  },
  {
    label: 'SUPPORT',
    description: 'For support with our website or services, reach out to us at',
    email: 'support@mirexagroup.com',
  },
  {
    label: 'INTERNATIONAL RIGHTS',
    description: 'For international rights inquiries, reach out to our rights team at',
    email: 'rights@mirexagroup.com',
  },
  {
    label: 'QUERIES',
    description: 'For query letters and submission questions, reach out to us at',
    email: 'queries@mirexagroup.com',
  },
  {
    label: 'SUBMISSIONS',
    description: 'For manuscript submissions, reach out to us at',
    email: 'submission@mirexagroup.com',
  },
  {
    label: 'INTERNATIONAL PUBLISHING',
    description: 'For international publishing inquiries, reach out to us at',
    email: 'publishing@mirexagroup.com',
  },
];

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="border-b border-white/10 bg-[#121212] py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Heading matching reference contact layout */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-4 w-[1.5px] bg-[#FFA200]" />
              <p className="aod-mono-s text-white">CONTACT</p>
            </div>
            <h2 className="mt-5 text-balance aod-hero-title text-[#FFA200]">Get in touch.</h2>
          </div>

          {/* Right Email Directory List (No forms) */}
          <div className="lg:col-span-7">
            <p className="max-w-xl aod-body text-[#D4D4D4] leading-relaxed">
              Whether you are an author, a publisher, or a film and television partner, we would
              love to hear from you. Please direct your message to the address that best fits your
              inquiry.
            </p>

            <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
              {CONTACT_DESKS.map((desk) => (
                <div key={desk.label} className="py-7 space-y-2">
                  <h3 className="aod-mono-xs text-[#FFA200]">{desk.label}</h3>
                  <p className="aod-small-body text-[#E5E5E5] leading-relaxed">
                    {desk.description}{' '}
                    <a
                      href={`mailto:${desk.email}`}
                      className="text-[#FFA200] underline decoration-[#FFA200]/40 underline-offset-4 hover:text-white hover:decoration-white transition-colors"
                    >
                      {desk.email}
                    </a>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
