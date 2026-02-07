"use client";

import React from "react"

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Ein Fehler ist aufgetreten.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut."
      );
    } finally {
      setLoading(false);
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      label: "Telefon",
      value: "+49 (0) 123 456 789",
      href: "tel:+4915XXXXXXXX",
    },
    {
      icon: Mail,
      label: "E-Mail",
      value: "info@rfr-objektservice.de",
      href: "mailto:info@rfr-objektservice.de",
    },
    {
      icon: MapPin,
      label: "Adresse",
      value: "Musterstraße 1, 12345 Musterstadt",
      href: null,
    },
    {
      icon: Clock,
      label: "Öffnungszeiten",
      value: "Mo-Fr: 07:00-18:00 | Sa: nach Vereinbarung",
      href: null,
    },
  ];

  return (
    <section id="kontakt" className="bg-card py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[hsl(197,70%,34%)]">
            Kontakt
          </span>
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Jetzt kostenlos anfragen
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground leading-relaxed">
            Kontaktieren Sie uns für eine unverbindliche Beratung und ein
            kostenloses Angebot. Wir melden uns innerhalb von 24 Stunden bei
            Ihnen.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <div className="flex flex-col gap-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-[hsl(197,70%,34%)]/10 text-[hsl(197,70%,34%)]">
                    <info.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="font-medium text-foreground transition-colors hover:text-[hsl(197,70%,34%)]"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="font-medium text-foreground">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Trust badges */}
            <div className="mt-10 rounded-xl border border-border bg-background p-6">
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Unsere Garantien
              </h4>
              <ul className="flex flex-col gap-3">
                {[
                  "Kostenlose Besichtigung vor Ort",
                  "Transparente Festpreise",
                  "Fachgerechte Entsorgung",
                  "Besenreine Übergabe",
                  "Versichert & haftpflichtgeschützt",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-foreground/80"
                  >
                    <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[hsl(93,45%,50%)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-[hsl(93,45%,50%)]/30 bg-[hsl(93,45%,50%)]/5 p-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(93,45%,50%)]/10">
                  <Send className="h-8 w-8 text-[hsl(93,45%,50%)]" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-foreground">
                  Vielen Dank für Ihre Anfrage!
                </h3>
                <p className="text-muted-foreground">
                  Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-border bg-background p-8 shadow-sm"
              >
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      placeholder="Ihr vollständiger Name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">E-Mail *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="ihre@email.de"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+49 (0) ..."
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="service">Gewünschte Leistung *</Label>
                    <select
                      id="service"
                      required
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                    >
                      <option value="">Bitte wählen...</option>
                      <option value="reinigung">Gebäudereinigung</option>
                      <option value="entruempelung">Entrümpelung</option>
                      <option value="haushaltsaufloesung">
                        Haushaltsauflösung
                      </option>
                      <option value="buero">Büroreinigung</option>
                      <option value="baureinigung">Baureinigung</option>
                      <option value="sonderreinigung">Sonderreinigung</option>
                      <option value="sonstiges">Sonstiges</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-2">
                  <Label htmlFor="message">Ihre Nachricht *</Label>
                  <Textarea
                    id="message"
                    placeholder="Beschreiben Sie kurz Ihr Anliegen, z.B. Art und Größe des Objekts..."
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>
                {error && (
                  <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                    {error}
                  </div>
                )}
                <p className="mt-4 text-xs text-muted-foreground">
                  Mit dem Absenden stimmen Sie unserer Datenschutzerklärung zu. Ihre
                  Daten werden vertraulich behandelt und nicht an Dritte
                  weitergegeben.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={loading}
                  className="mt-6 w-full bg-[hsl(197,70%,34%)] text-[hsl(0,0%,100%)] hover:bg-[hsl(197,70%,28%)] disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <svg className="mr-2 h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Wird gesendet...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      Anfrage absenden
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
