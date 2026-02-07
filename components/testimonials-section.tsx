import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Thomas M.",
    role: "Hausverwaltung",
    text: "Die Treppenhausreinigung durch RFR Objektservice ist tadellos. Immer pünktlich, immer gründlich. Unsere Mieter sind sehr zufrieden. Absolute Empfehlung!",
    rating: 5,
  },
  {
    name: "Sabine K.",
    role: "Privatkundin",
    text: "Nach dem Todesfall meines Vaters hat RFR die komplette Haushaltsauflösung übernommen. Sehr einfühlsam und professionell. Der Festpreis wurde eingehalten, keine versteckten Kosten.",
    rating: 5,
  },
  {
    name: "Michael R.",
    role: "Gewerbeimmobilien",
    text: "Wir nutzen RFR Objektservice für unsere Büroreinigung. Die Qualität ist konstant hoch und das Preis-Leistungs-Verhältnis stimmt. Sehr empfehlenswert.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="referenzen" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[hsl(197,70%,34%)]">
            Kundenstimmen
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Das sagen unsere Kunden
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground leading-relaxed">
            Überzeugen Sie sich selbst von der Qualität unserer Arbeit. Unsere
            Kunden schätzen unsere Zuverlässigkeit und Professionalität.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="relative rounded-2xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-lg"
            >
              <Quote className="mb-4 h-8 w-8 text-[hsl(197,70%,34%)]/20" />
              <div className="mb-4 flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={`star-${testimonial.name}-${i}`}
                    className="h-4 w-4 fill-[hsl(43,96%,56%)] text-[hsl(43,96%,56%)]"
                  />
                ))}
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                {`"${testimonial.text}"`}
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
