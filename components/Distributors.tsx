/* eslint-disable @next/next/no-img-element -- logos can be any size or come from any web address */
import distributors from '@/data/distributors.json';

export default function Distributors() {
  return (
    <section id="distributors" className="bg-[#F8F9FA] py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-navy">Authorized Distributors</h2>
            <div className="mx-auto mb-4 h-1 w-24 bg-maroon" />
          </div>

          {/* Distributors Grid */}
          <div className="grid gap-5 md:grid-cols-2">
            {distributors.map(({ name, logo }) => (
              <div
                key={name}
                className="rounded-lg border-l-4 border-maroon bg-white px-6 py-4 shadow-md transition-shadow hover:shadow-xl"
              >
                <div className="flex items-center space-x-4">
                  {/* Logo, or the building icon when there is no logo */}
                  <div className="flex-shrink-0">
                    {logo ? (
                      <img src={logo} alt={`${name} logo`} loading="lazy" className="h-14 w-24 object-contain object-left" />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F5FB]">
                        <svg className="h-7 w-7" fill="none" stroke="#0088CC" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-xl leading-snug font-bold text-navy">{name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
