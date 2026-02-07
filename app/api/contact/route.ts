import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validation
    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: "Bitte füllen Sie alle Pflichtfelder aus." },
        { status: 400 }
      );
    }

    const serviceLabels: Record<string, string> = {
      reinigung: "Gebäudereinigung",
      entruempelung: "Entrümpelung",
      haushaltsaufloesung: "Haushaltsauflösung",
      buero: "Büroreinigung",
      baureinigung: "Baureinigung",
      sonderreinigung: "Sonderreinigung",
      sonstiges: "Sonstiges",
    };

    const serviceLabel = serviceLabels[service] || service;

    const { error } = await resend.emails.send({
      from: "RFR Objektservice <onboarding@resend.dev>",
      to: "artur.rosenkranz@rfr-objektservice.de",
      replyTo: email,
      subject: `Neue Anfrage: ${serviceLabel} - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #1a7a9b; padding: 24px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #ffffff; margin: 0; font-size: 22px;">Neue Kontaktanfrage</h1>
            <p style="color: #d4eef5; margin: 8px 0 0 0; font-size: 14px;">über die RFR Objektservice Website</p>
          </div>
          
          <div style="border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; padding: 24px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151; width: 140px; vertical-align: top;">Name:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; color: #1f2937;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151; vertical-align: top;">E-Mail:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; color: #1f2937;">
                  <a href="mailto:${email}" style="color: #1a7a9b;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151; vertical-align: top;">Telefon:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; color: #1f2937;">${phone || "Nicht angegeben"}</td>
              </tr>
              <tr>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6; font-weight: bold; color: #374151; vertical-align: top;">Leistung:</td>
                <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6;">
                  <span style="background-color: #e6f4f8; color: #1a7a9b; padding: 4px 12px; border-radius: 4px; font-size: 14px; font-weight: 500;">${serviceLabel}</span>
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; font-weight: bold; color: #374151; vertical-align: top;">Nachricht:</td>
                <td style="padding: 12px 0; color: #1f2937; line-height: 1.6;">${message.replace(/\n/g, "<br>")}</td>
              </tr>
            </table>

            <div style="margin-top: 24px; padding: 16px; background-color: #f9fafb; border-radius: 6px; font-size: 13px; color: #6b7280;">
              <strong>Tipp:</strong> Sie können direkt auf diese E-Mail antworten, um dem Kunden zu schreiben.
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "E-Mail konnte nicht gesendet werden." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut." },
      { status: 500 }
    );
  }
}
