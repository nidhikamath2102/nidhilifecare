import { navLinks, site } from '@/lib/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-navy-dark text-white">
      <div className="wrap grid gap-12 py-14 md:grid-cols-3">
        <div>
          <h3 className="text-2xl font-bold">{site.name}</h3>
          <p className="mt-4 leading-relaxed">
            Your trusted partner in diagnostic equipment solutions, committed to excellence in healthcare.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-semibold">Quick Links</h4>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sky underline-offset-4 hover:text-white hover:underline">
                  {link.label === 'Contact' ? 'Contact Us' : link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-semibold">Contact Information</h4>
          <ul className="mt-4 space-y-4 text-sky">
            <li>
              Regd. e Sales Office:
              {site.officeLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </li>
            <li>
              <a href={site.phone.href} className="underline-offset-4 hover:text-white hover:underline">{site.phone.label}</a>
            </li>
            <li className="wrap-anywhere">
              <a href={`mailto:${site.email}`} className="underline-offset-4 hover:text-white hover:underline">{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/25 py-6 text-center text-sky">
        &copy; {currentYear} Nidhi Life Care. All rights reserved.
      </div>
    </footer>
  );
}
