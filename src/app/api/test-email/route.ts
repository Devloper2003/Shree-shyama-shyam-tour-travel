
import { NextResponse } from "next/server";
import { sendEnquiryEmail } from "@/lib/email";

/**
 * GET /api/test-email
 *
 * Quick test endpoint — sends a test email and returns the result.
 * Use this to verify Resend is working without submitting a full enquiry.
 *
 * Usage: visit /api/test-email in your browser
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

  return NextResponse.json({
    ok: true,
    timestamp: new Date().toISOString(),
    emailResult: result,
    config: {
      apiKeySet: !!process.env.RESEND_API_KEY,
      fromEmail: process.env.RESEND_FROM_EMAIL || "Shree Shyam Travels <onboarding@resend.dev> (default)",
      notifyEmail: process.env.ENQUIRY_NOTIFY_EMAIL || "lunovixstudioofficial@gmail.com (default)",
      domainVerified: !(process.env.RESEND_FROM_EMAIL || "").includes("onboarding@resend.dev"),
    },
  });
}
