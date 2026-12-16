
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { siteConfig, buildWhatsAppLink, buildTelLink, buildMailtoLink } from "@/lib/site-config";
import { sendEnquiryEmail } from "@/lib/email";

/**
 * POST /api/enquiries
 *
 * Receives a Braj Yatra booking/enquiry submission from the website's contact
 * form, the popular-route "Book this route" buttons, or the fare calculator's
 * "Book this fare" button. Persists the enquiry to the database, sends an email
 * notification via Resend (blocking — waits for result), then returns deep links
 * so the customer can also push the same enquiry to WhatsApp, Email, or Phone.
 *
 * Request body (JSON):
 *   name, phone, email?, pickup, drop, yatraPackage?, vehicleType?,
 *   tripType?, pickupDate?, pickupTime?, passengers?, notes?, source?
 *
 * Response: { ok, enquiryId, emailSent, emailError?, whatsapp, phone, email }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Minimal validation — only the essentials are required.
    const required = ["name", "phone", "pickup", "drop"];
    for (const key of required) {
      const value = body?.[key];
      if (!value || typeof value !== "string" || value.trim().length === 0) {
        return NextResponse.json(
          { ok: false, error: `Missing required field: ${key}` },
          { status: 400 }
        );
      }
    }

    // Save enquiry to database
    const enquiry = await db.enquiry.create({
      data: {
        name: String(body.name).trim().slice(0, 120),
        phone: String(body.phone).trim().slice(0, 30),
        email: body.email ? String(body.email).trim().slice(0, 160) : null,
        pickup: String(body.pickup).trim().slice(0, 200),
        drop: String(body.drop).trim().slice(0, 200),
        yatraPackage: body.yatraPackage ? String(body.yatraPackage).slice(0, 100) : null,
        vehicleType: body.vehicleType ? String(body.vehicleType).slice(0, 60) : null,
        tripType: body.tripType ? String(body.tripType).slice(0, 40) : null,
        pickupDate: body.pickupDate ? String(body.pickupDate).slice(0, 20) : null,
        pickupTime: body.pickupTime ? String(body.pickupTime).slice(0, 20) : null,
        passengers: body.passengers ? String(body.passengers).slice(0, 20) : null,
        notes: body.notes ? String(body.notes).slice(0, 1000) : null,
        source: body.source ? String(body.source).slice(0, 40) : "contact-form",
      },
    });

    // Compose the message for WhatsApp / email
    const lines = [
      `*Radhe Radhe! New Yatra Enquiry — Shree Shyam Tour & Travels*`,
      `*(Coordinator: ${siteConfig.contactPerson})*`,
      ``,
      `Name: ${enquiry.name}`,
      `Phone: ${enquiry.phone}`,
      enquiry.email ? `Email: ${enquiry.email}` : null,
      ``,
      `Pickup: ${enquiry.pickup}`,
      `Drop: ${enquiry.drop}`,
      enquiry.yatraPackage ? `Yatra Package: ${enquiry.yatraPackage}` : null,
      enquiry.vehicleType ? `Vehicle: ${enquiry.vehicleType}` : null,
      enquiry.tripType ? `Yatra Type: ${enquiry.tripType}` : null,
      enquiry.pickupDate ? `Date: ${enquiry.pickupDate}` : null,
      enquiry.pickupTime ? `Time: ${enquiry.pickupTime}` : null,
      enquiry.passengers ? `Pilgrims: ${enquiry.passengers}` : null,
      enquiry.notes ? `Sankalp/Notes: ${enquiry.notes}` : null,
      ``,
      `Source: ${enquiry.source}`,
      `Enquiry ID: ${enquiry.id}`,
    ].filter(Boolean) as string[];

    const messageText = lines.join("\n");

    // Send email notification via Resend — BLOCKING (await result)
    // This way we know if email was sent or failed
    const emailResult = await sendEnquiryEmail({
      enquiryId: enquiry.id,
      name: enquiry.name,
      phone: enquiry.phone,
      email: enquiry.email,
      pickup: enquiry.pickup,
      drop: enquiry.drop,
      yatraPackage: enquiry.yatraPackage,
      vehicleType: enquiry.vehicleType,
      tripType: enquiry.tripType,
      pickupDate: enquiry.pickupDate,
      pickupTime: enquiry.pickupTime,
      passengers: enquiry.passengers,
      notes: enquiry.notes,
      source: enquiry.source,
    });

    return NextResponse.json({
      ok: true,
      enquiryId: enquiry.id,
      emailSent: emailResult.sent,
      emailMessageId: emailResult.messageId,
      emailError: emailResult.error,
      emailFrom: emailResult.from,
      emailTo: emailResult.to,
      whatsapp: buildWhatsAppLink(messageText),
      phone: buildTelLink(),
      email: buildMailtoLink(`New Braj Yatra Enquiry — ${enquiry.name}`, messageText),
      messagePreview: messageText,
    });
  } catch (err: any) {
    console.error("[/api/enquiries] error:", err);
    return NextResponse.json(
      { ok: false, error: err?.message || "Failed to submit enquiry." },
      { status: 500 }
    );
  }
}

/**
 * GET /api/enquiries
 * Returns endpoint status + email config check.
 */
export async function GET() {
  const hasApiKey = !!process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Shree Shyam Travels <onboarding@resend.dev>";
  const notifyEmail = process.env.ENQUIRY_NOTIFY_EMAIL || "lunovixstudioofficial@gmail.com";

  return NextResponse.json({
    ok: true,
    message: "Enquiries endpoint is live. Use POST to submit an enquiry.",
    emailConfigured: hasApiKey,
    fromEmail,
    notifyEmail,
    domainVerified: !fromEmail.includes("onboarding@resend.dev"),
  });
}
