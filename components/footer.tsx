import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[hsl(207,45%,12%)] py-16 text-[hsl(0,0%,100%)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div className="lg:col-span-1">
            <img
              src="/images/img-0332-202.png"
              alt="RFR Objektservice Logo"
              className="mb-6 h-12 w-auto brightness-0 invert"
            />
            <p className="text-sm leading-relaxed text-[hsl(0,0%,100%)]/70">
              Ihr zuverlässiger Partner für professionelle Gebäudereinigung,
              Entrümpelung und Haushaltsauflösung. Qualität nach DIN-Normen.
            </p>
          </div>

          {/* Services links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[hsl(0,0%,100%)]/50">
              Leistungen
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                "Gebäudereinigung",
                "Entrümpelung",
                "Haushaltsauflösung",
                "Büroreinigung",
                "Baureinigung",
                "Sonderreinigung",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#leistungen"
                    className="text-sm text-[hsl(0,0%,100%)]/70 transition-colors hover:text-[hsl(0,0%,100%)]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[hsl(0,0%,100%)]/50">
              Rechtliches
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                "Impressum",
                "Datenschutz",
                "AGB",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-[hsl(0,0%,100%)]/70 transition-colors hover:text-[hsl(0,0%,100%)]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[hsl(0,0%,100%)]/50">
              Kontakt
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-[hsl(93,45%,55%)]" />
                <a
                  href="tel:+4915XXXXXXXX"
                  className="text-sm text-[hsl(0,0%,100%)]/70 transition-colors hover:text-[hsl(0,0%,100%)]"
                >
                  +49 (0) 123 456 789
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-[hsl(93,45%,55%)]" />
                <a
                  href="mailto:info@rfr-objektservice.de"
                  className="text-sm text-[hsl(0,0%,100%)]/70 transition-colors hover:text-[hsl(0,0%,100%)]"
                >
                  info@rfr-objektservice.de
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[hsl(93,45%,55%)]" />
                <span className="text-sm text-[hsl(0,0%,100%)]/70">
                  Musterstraße 1<br />
                  12345 Musterstadt
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[hsl(0,0%,100%)]/10 pt-8 md:flex-row">
          <p className="text-sm text-[hsl(0,0%,100%)]/50">
            {`© ${new Date().getFullYear()} RFR Objektservice. Alle Rechte vorbehalten.`}
          </p>
          <div className="flex items-center gap-2 text-sm text-[hsl(0,0%,100%)]/50">
            <span className="h-2 w-2 rounded-full bg-[hsl(93,45%,50%)]" />
            Zertifiziert nach DIN 77400 & DIN EN ISO 9001
          </div>
        </div>
      </div>
    </footer>
  );
}
