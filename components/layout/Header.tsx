import Link from "next/link";
import { mainNav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50">
      <nav aria-label="Main" className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" prefetch={false} className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-on-light.png" alt="" width={173} height={256} className="h-7 w-auto" />
          <span className="text-[1.05rem] font-bold tracking-[-0.02em] [font-variation-settings:'wdth'_112]">AJ Toolbox</span>
        </Link>
        <ul className="hidden items-center gap-8 text-[0.95rem] md:flex">
          {mainNav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="nav-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/#book" className="btn-primary h-10 px-5 text-sm">
          Book a demo
        </Link>
      </nav>
    </header>
  );
}
