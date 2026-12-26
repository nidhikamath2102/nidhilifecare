/* eslint-disable @next/next/no-img-element -- logos can be any size or come from any web address */
import data from '@/data/distributors.json';

type Product = { name: string; subtitle?: string; text?: string };
type Distributor = { name: string; logo?: string; products?: Product[] };

const distributors: Distributor[] = data;

function Card({ name, logo, products }: Distributor) {
  return (
    <div className="rounded-lg border-l-4 border-maroon bg-white px-6 py-4 shadow-md transition-shadow hover:shadow-xl">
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
        <h3 className="text-xl leading-snug font-bold text-navy">{name}</h3>
      </div>

      {products && products.length > 0 && (
        <details className="group mt-4 border-t border-line">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 pt-1 font-semibold text-maroon select-none marker:hidden hover:text-maroon-dark [&::-webkit-details-marker]:hidden">
            <span>Products ({products.length})</span>
            <svg className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <ul className="space-y-4 pt-2 pb-1">
            {products.map((product) => (
              <li key={product.name} className="leading-relaxed text-muted">
                <strong className="font-semibold text-navy">{product.name}</strong>
                {product.subtitle && <span className="block font-medium text-ink">{product.subtitle}</span>}
                {product.text && <> {product.text}</>}
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export default function Distributors() {
  // Two independent columns on wide screens, so opening a long card never leaves a gap beside it.
  // Items alternate left, right, left, right, so the reading order stays the same as the list.
  const columns = [0, 1].map((n) => distributors.filter((_, i) => i % 2 === n));

  return (
    <section id="distributors" className="bg-[#F8F9FA] py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-bold text-navy">Authorized Distributors</h2>
            <div className="mx-auto mb-4 h-1 w-24 bg-maroon" />
          </div>

          {/* One column on phones */}
          <div className="flex flex-col gap-5 md:hidden">
            {distributors.map((d) => (
              <Card key={d.name} {...d} />
            ))}
          </div>

          {/* Two columns on wider screens */}
          <div className="hidden items-start gap-5 md:grid md:grid-cols-2">
            {columns.map((items, i) => (
              <div key={i} className="flex flex-col gap-5">
                {items.map((d) => (
                  <Card key={d.name} {...d} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
