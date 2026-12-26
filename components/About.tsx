import { site } from '@/lib/site';

function IconCircle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#E6F5FB]">
      <svg className="h-8 w-8" fill="none" stroke="#0088CC" viewBox="0 0 24 24" aria-hidden="true">
        {children}
      </svg>
    </div>
  );
}

export default function About() {
  return (
    <section id="about">
      <div className="wrap py-16 lg:py-24">
        <h2 className="text-4xl leading-tight font-bold text-navy">About Nidhi Life Care</h2>
        <div className="mt-2 h-1 w-24 bg-maroon" />

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="flex items-start gap-5">
            <IconCircle>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </IconCircle>
            <div>
              <h3 className="text-2xl font-semibold text-navy">Established</h3>
              <p className="mt-2 font-display text-5xl leading-none font-bold text-maroon">{site.established}</p>
              <p className="mt-3 text-muted">Delivering Excellence in Healthcare Solutions</p>
            </div>
          </div>

          <div className="flex items-start gap-5">
            <IconCircle>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </IconCircle>
            <div>
              <h3 className="text-2xl font-semibold text-navy">Business Address</h3>
              <p className="mt-3 text-lg leading-relaxed whitespace-pre-line text-navy">{site.address}</p>
            </div>
          </div>
        </div>

        <p className="mt-14 max-w-4xl text-xl leading-relaxed lg:text-2xl lg:leading-relaxed">
          Nidhi Life Care is a pioneering healthcare service provider committed to delivering high-quality
          medical products and services to healthcare institutions across India. Guided by innovation,
          integrity, and excellence, we continuously strive to enhance healthcare support by offering
          comprehensive solutions that meet the highest international standards.
        </p>

        <div className="mt-16 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-navy">Vision</h2>
            <p className="mt-4 text-lg leading-relaxed">
              To be recognized as a leading healthcare service provider, setting benchmarks for excellence and
              innovation while positively impacting communities through our products and unmatched services.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-navy">Our Team</h2>
            <p className="mt-4 text-lg leading-relaxed">
              <strong>Nidhi Life Care</strong> boasts a team of dedicated and highly skilled professionals with
              extensive experience in the healthcare industry. Driven by a shared passion for making a meaningful
              impact on the lives of individuals and communities, our team remains at the heart of everything we
              do. As an organization, we continuously invest in their professional development and overall
              well-being, empowering them to grow, excel, and deliver the highest standards of care.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
