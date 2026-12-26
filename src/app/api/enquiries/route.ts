export const runtime = "edge";


import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { siteConfig, buildWhatsAppLink, buildTelLink, buildMailtoLink } from "@/lib/site-config";
import { sendEnquiryEmail } from "@/lib/email";

/**
 * POST /api/enquiries
 *
 * Receives a Braj Yatra booking/enquiry submission. Saves to database,
 * then sends TWO emails via Resend:
 *   1. Customer email — confirmation to customer's email (if provided)
 *   2. Owner email — notification to booking@shreeshyamtourandtravel.com
 *
 * Both emails are sent from noreply@shreeshyamtourandtravel.com (after
 * domain verification on Resend).
 *
 * Response: { ok, enquiryId, customerEmail, ownerEmail, whatsapp, phone, email }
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

    // Compose the message for WhatsApp / email links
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

    // Send BOTH emails (customer + owner) — blocking, waits for both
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
      emails: {
        customer: {
          sent: emailResult.customer.sent,
          to: emailResult.customer.to,
          messageId: emailResult.customer.messageId,
          error: emailResult.customer.error,
        },
        owner: {
          sent: emailResult.owner.sent,
          to: emailResult.owner.to,
          messageId: emailResult.owner.messageId,
          error: emailResult.owner.error,
        },
      },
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
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Shree Shyam Travels <noreply@shreeshyamtourandtravel.com>";
  const ownerEmail = process.env.OWNER_NOTIFY_EMAIL || process.env.ENQUIRY_NOTIFY_EMAIL || "booking@shreeshyamtourandtravel.com";
  const isTesting = fromEmail.includes("onboarding@resend.dev");

  return NextResponse.json({
    ok: true,
    message: "Enquiries endpoint is live. Use POST to submit an enquiry.",
    emailConfig: {
      apiKeySet: hasApiKey,
      fromEmail,
      ownerEmail,
      domainVerified: !isTesting,
      testingMode: isTesting,
      note: isTesting
        ? "Testing mode — emails only go to Resend signup email. Verify domain to send to booking@shreeshyamtourandtravel.com and customers."
        : "Production mode — emails sent from noreply@shreeshyamtourandtravel.com to booking@shreeshyamtourandtravel.com and customers.",
    },
  });
}
