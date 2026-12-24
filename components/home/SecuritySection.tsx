import { SECURITY } from "@/components/lms/content";

/** "Every student signs in as themselves": a one-time-code card and the six security points. */
export function SecuritySection() {
  return (
    <section id="security" className="container-x mt-32 scroll-mt-20 sm:mt-40">
      <div className="mb-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <h2 className="h-section">Every student signs in as themselves.</h2>
        <p className="max-w-md text-lg leading-relaxed text-muted">
          Proper logins, email codes and your own database, so your content stays with the students who paid for it.
        </p>
      </div>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="otp-card" aria-hidden="true">
          <p className="text-sm text-muted">Check your email</p>
          <p className="mt-1 text-xl font-semibold">Enter the 6-digit code</p>
          <p className="mt-1 text-sm text-dim">We sent it to sara.k••••@gmail.com</p>
          <div className="mt-6 flex gap-2">
            {["4", "8", "1", "9", "0", "6"].map((d, i) => (
              <span key={i} className="otp-digit" style={{ "--i": i } as React.CSSProperties}>
                {d}
              </span>
            ))}
          </div>
          <div className="otp-ok mt-6">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Email confirmed. Signed in on this device.
          </div>
        </div>
        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {SECURITY.map(([title, text]) => (
            <li key={title} className="flex gap-3">
              <svg className="price-tick mt-1.5" viewBox="0 0 40 32" aria-hidden="true">
                <path d="M3 17 C 8 21, 11 25, 14 29 C 20 18, 28 9, 37 3" />
              </svg>
              <span>
                <span className="block text-lg font-medium">{title}</span>
                <span className="mt-1 block leading-relaxed text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
