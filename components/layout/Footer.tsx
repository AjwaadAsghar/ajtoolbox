import Link from "next/link";
import { COUNTRY_PAGES } from "@/lib/countries";
import { footerNav, mainNav, site, whatsappUrl } from "@/lib/site";

export function Footer() {
  const wa = whatsappUrl();
  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="max-w-sm">
          <p className="text-lg font-bold tracking-[-0.02em] ">AJ Toolbox</p>
          <p className="mt-3 leading-relaxed text-muted">An LMS for tuition academies, set up under your own name and domain.</p>
          <div className="mt-5 flex flex-col gap-1.5 text-sm">
            <a href={`mailto:${site.email}`} className="w-fit underline decoration-line underline-offset-4 hover:decoration-pen">
              {site.email}
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener" className="w-fit underline decoration-line underline-offset-4 hover:decoration-pen">
                WhatsApp +{site.whatsapp}
              </a>
            )}
          </div>
        </div>
        <nav aria-label="The LMS">
          <p className="mb-4 text-sm text-dim">The LMS</p>
          <ul className="space-y-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#faq" className="text-muted transition-colors hover:text-fg">
                Questions
              </Link>
            </li>
            {COUNTRY_PAGES.map((c) => (
              <li key={c.slug}>
                <Link href={`/lms/${c.slug}`} className="text-muted transition-colors hover:text-fg">
                  LMS in {c.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Studio">
          <p className="mb-4 text-sm text-dim">Studio</p>
          <ul className="space-y-2.5 text-sm">
            {footerNav
              .filter((item) => item.href !== "/work/chembridge-lms")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </div>
      <div className="container-x flex flex-col gap-2 border-t border-line py-6 text-xs text-dim sm:flex-row sm:justify-between">
        <p>© 2026 AJ Toolbox</p>
        <p>Founded by {site.author.name}</p>
      </div>
    </footer>
  );
}
