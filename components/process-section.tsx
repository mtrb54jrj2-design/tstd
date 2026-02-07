import { Phone, ClipboardList, Hammer, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Phone,
    step: "01",
    title: "Kontaktaufnahme",
    description:
      "Rufen Sie uns an oder nutzen Sie unser Kontaktformular. Wir beraten Sie kostenlos und unverbindlich.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Besichtigung & Angebot",
    description:
      "Wir besichtigen Ihr Objekt vor Ort und erstellen Ihnen ein transparentes Festpreisangebot.",
  },
  {
    icon: Hammer,
    step: "03",
    title: "Durchführung",
    description:
      "Unser professionelles Team führt die Arbeiten termingerecht und gründlich nach DIN-Normen durch.",
  },
  {
    icon: CheckCircle,
    step: "04",
    title: "Abnahme & Übergabe",
    description:
      "Gemeinsame Abnahme mit Qualitätskontrolle. Besenreine Übergabe garantiert.",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-[hsl(207,45%,15%)] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[hsl(93,45%,55%)]">
            So arbeiten wir
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-[hsl(0,0%,100%)] md:text-4xl">
            In 4 Schritten zum sauberen Ergebnis
          </h2>
          <p className="mx-auto max-w-2xl leading-relaxed text-[hsl(0,0%,100%)]/70">
            Unser bewährter Ablauf sorgt für ein transparentes und
            professionelles Ergebnis bei jedem Auftrag.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <div key={item.title} className="relative text-center">
              {index < steps.length - 1 && (
                <div className="absolute right-0 top-10 hidden h-px w-full translate-x-1/2 bg-[hsl(0,0%,100%)]/10 lg:block" />
              )}
              <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-[hsl(197,70%,34%)] text-[hsl(0,0%,100%)]">
                <item.icon className="h-8 w-8" />
                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[hsl(93,45%,50%)] text-xs font-bold text-[hsl(0,0%,100%)]">
                  {item.step}
                </span>
              </div>
              <h3 className="mb-3 text-lg font-bold text-[hsl(0,0%,100%)]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[hsl(0,0%,100%)]/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
