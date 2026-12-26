export const runtime = "edge";


import { NextResponse } from "next/server";
import { sendEnquiryEmail } from "@/lib/email";

/**
 * GET /api/test-email
 *
 * Test endpoint — sends both customer + owner test emails.
 * Visit this URL in your browser to test the email system.
 */
export async function GET() {
  const result = await sendEnquiryEmail({
    enquiryId: "test-" + Date.now(),
    name: "Test User",
    phone: "+919999999999",
    email: "test@example.com",
    pickup: "Delhi",
    drop: "Mathura Vrindavan",
    yatraPackage: "2N / 3D Customized Braj Yatra",
    vehicleType: "Sedan",
    tripType: "same-day",
    pickupDate: "2026-12-20",
    pickupTime: "08:00",
    passengers: "2",
    notes: "This is a test enquiry from the API test endpoint.",
    source: "test-endpoint",
  });

  const fromEmail = process.env.RESEND_FROM_EMAIL || "Shree Shyam Travels <noreply@shreeshyamtourandtravel.com>";
  const isTesting = fromEmail.includes("onboarding@resend.dev");

  return NextResponse.json({
    ok: true,
    timestamp: new Date().toISOString(),
    config: {
      apiKeySet: !!process.env.RESEND_API_KEY,
      fromEmail,
      ownerEmail: process.env.OWNER_NOTIFY_EMAIL || process.env.ENQUIRY_NOTIFY_EMAIL || "booking@shreeshyamtourandtravel.com",
      domainVerified: !isTesting,
      testingMode: isTesting,
    },
    emails: {
      customer: result.customer,
      owner: result.owner,
    },
    summary: {
      customerEmailSent: result.customer.sent,
      ownerEmailSent: result.owner.sent,
      customerError: result.customer.error,
      ownerError: result.owner.error,
    },
  });
}
