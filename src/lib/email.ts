import { Resend } from "resend";

/**
 * ============================================================================
 *  EMAIL UTILITY — Resend API (Dual email: Customer + Owner)
 * ============================================================================
 *
 * When a customer submits an enquiry, TWO emails are sent:
 *
 * 1. CUSTOMER EMAIL (confirmation):
 *    From: noreply@shreeshyamtourandtravel.com
 *    To:   customer's email (if provided)
 *    Subject: "We received your Braj Yatra enquiry — Shree Shyam Travels"
 *
 * 2. OWNER EMAIL (notification):
 *    From: noreply@shreeshyamtourandtravel.com
 *    To:   booking@shreeshyamtourandtravel.com
 *    Subject: "Radhe Radhe! New Yatra Enquiry — [Customer Name]"
 *
 * CONFIGURATION (env vars):
 *   RESEND_API_KEY        = re_xxx (required)
 *   RESEND_FROM_EMAIL     = Shree Shyam Travels <noreply@shreeshyamtourandtravel.com>
 *                           (requires domain verification on Resend)
 *   OWNER_NOTIFY_EMAIL    = booking@shreeshyamtourandtravel.com
 *
 * TESTING MODE (domain not verified):
 *   RESEND_FROM_EMAIL     = Shree Shyam Travels <onboarding@resend.dev>
 *   OWNER_NOTIFY_EMAIL    = (your Resend signup email)
 *   Customer email is SKIPPED in testing mode (can only send to signup email)
 * ============================================================================
 */

type EnquiryEmailData = {
  enquiryId: string;
  name: string;
  phone: string;
  email?: string | null;
  pickup: string;
  drop: string;
  yatraPackage?: string | null;
  vehicleType?: string | null;
  tripType?: string | null;
  pickupDate?: string | null;
  pickupTime?: string | null;
  passengers?: string | null;
  notes?: string | null;
  source?: string;
};

export type EmailResult = {
  sent: boolean;
  messageId?: string;
  error?: string;
  from: string;
  to: string;
  type: "customer" | "owner";
};

export type DualEmailResult = {
  customer: EmailResult;
  owner: EmailResult;
};

/**
 * Get from email — official domain email.
 * Uses RESEND_FROM_EMAIL env var, or defaults to official domain.
 */
function getFromEmail(): string {
  return (
    process.env.RESEND_FROM_EMAIL ||
    "Shree Shyam Travels <noreply@shreeshyamtourandtravel.com>"
  );
}

/**
 * Get owner notification email — booking@shreeshyamtourandtravel.com
 */
function getOwnerEmail(): string {
  return (
    process.env.OWNER_NOTIFY_EMAIL ||
    process.env.ENQUIRY_NOTIFY_EMAIL ||
    "booking@shreeshyamtourandtravel.com"
  );
}

/**
 * Check if we're in testing mode (domain not verified).
 * In testing mode, we can only send to the Resend signup email.
 */
function isTestingMode(): boolean {
  const from = getFromEmail();
  return from.includes("onboarding@resend.dev");
}

/**
 * ============================================================================
 *  OWNER EMAIL — notification to booking@shreeshyamtourandtravel.com
 * ============================================================================
 */
export async function sendOwnerEmail(data: EnquiryEmailData): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = getFromEmail();
  const ownerEmail = getOwnerEmail();

  if (!apiKey) {
    return {
      sent: false,
      error: "RESEND_API_KEY not configured",
      from: fromEmail,
      to: ownerEmail,
      type: "owner",
    };
  }

  try {
    const resend = new Resend(apiKey);

    const rows = [
      `<tr><td style="padding:8px 12px;color:#666;">Name</td><td style="padding:8px 12px;font-weight:bold;">${data.name}</td></tr>`,
      `<tr><td style="padding:8px 12px;color:#666;">Phone</td><td style="padding:8px 12px;font-weight:bold;">${data.phone}</td></tr>`,
      data.email ? `<tr><td style="padding:8px 12px;color:#666;">Email</td><td style="padding:8px 12px;">${data.email}</td></tr>` : "",
      `<tr><td style="padding:8px 12px;color:#666;">Pickup</td><td style="padding:8px 12px;">${data.pickup}</td></tr>`,
      `<tr><td style="padding:8px 12px;color:#666;">Drop</td><td style="padding:8px 12px;">${data.drop}</td></tr>`,
      data.yatraPackage ? `<tr><td style="padding:8px 12px;color:#666;">Yatra Package</td><td style="padding:8px 12px;">${data.yatraPackage}</td></tr>` : "",
      data.vehicleType ? `<tr><td style="padding:8px 12px;color:#666;">Vehicle</td><td style="padding:8px 12px;">${data.vehicleType}</td></tr>` : "",
      data.tripType ? `<tr><td style="padding:8px 12px;color:#666;">Yatra Type</td><td style="padding:8px 12px;">${data.tripType}</td></tr>` : "",
      data.pickupDate ? `<tr><td style="padding:8px 12px;color:#666;">Date</td><td style="padding:8px 12px;">${data.pickupDate}</td></tr>` : "",
      data.pickupTime ? `<tr><td style="padding:8px 12px;color:#666;">Time</td><td style="padding:8px 12px;">${data.pickupTime}</td></tr>` : "",
      data.passengers ? `<tr><td style="padding:8px 12px;color:#666;">Pilgrims</td><td style="padding:8px 12px;">${data.passengers}</td></tr>` : "",
      data.notes ? `<tr><td style="padding:8px 12px;color:#666;">Notes</td><td style="padding:8px 12px;">${data.notes}</td></tr>` : "",
    ].filter(Boolean).join("");

    const { data: responseData, error } = await resend.emails.send({
      from: fromEmail,
      to: [ownerEmail],
      subject: `Radhe Radhe! New Yatra Enquiry — ${data.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #1e3a5f, #2c5282); padding: 20px; border-radius: 8px 8px 0 0;">
            <h1 style="color: #ffd700; margin: 0; font-size: 22px;">Radhe Radhe!</h1>
            <p style="color: white; margin: 5px 0 0;">New Braj Yatra Enquiry Received</p>
          </div>
          <div style="background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
            <p style="color: #374151; margin-bottom: 16px;">A new enquiry has been submitted on your website. Details below:</p>
            <table style="width: 100%; border-collapse: collapse;">
              ${rows}
            </table>
            <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
              <p style="color: #6b7280; font-size: 13px; margin: 0;">
                Enquiry ID: <code style="background: #e5e7eb; padding: 2px 6px; border-radius: 4px;">${data.enquiryId}</code><br>
                Source: ${data.source || "contact-form"}<br>
                Received: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}
              </p>
            </div>
            <div style="margin-top: 20px; text-align: center;">
              <a href="https://wa.me/91${data.phone.replace(/\D/g, "")}" style="display: inline-block; background: #25d366; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold;">
                Reply on WhatsApp
              </a>
            </div>
          </div>
          <p style="color: #9ca3af; font-size: 12px; text-align: center; margin-top: 16px;">
            This is an automated notification from Shree Shyam Tour & Travels website.
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("[email] Owner email error:", error);
      return {
        sent: false,
        error: `Resend: ${error.name} — ${error.message}`,
        from: fromEmail,
        to: ownerEmail,
        type: "owner",
      };
    }

    console.log("[email] ✅ Owner email sent! ID:", responseData?.id, "To:", ownerEmail);
    return {
      sent: true,
      messageId: responseData?.id,
      from: fromEmail,
      to: ownerEmail,
      type: "owner",
    };
  } catch (err: any) {
    console.error("[email] Owner email failed:", err);
    return {
      sent: false,
      error: err?.message || "Unknown error",
      from: fromEmail,
      to: ownerEmail,
      type: "owner",
    };
  }
}

/**
 * ============================================================================
 *  CUSTOMER EMAIL — confirmation to customer's email
 * ============================================================================
 */
export async function sendCustomerEmail(data: EnquiryEmailData): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = getFromEmail();
  const customerEmail = data.email || "";

  // If customer didn't provide an email, skip customer email
  if (!customerEmail) {
    return {
      sent: false,
      error: "Customer did not provide an email address",
      from: fromEmail,
      to: customerEmail,
      type: "customer",
    };
  }

  // In testing mode (onboarding@resend.dev), we can only send to the
  // Resend signup email — NOT to the customer's email.
  // So skip customer email in testing mode.
  if (isTestingMode()) {
    console.log("[email] Testing mode — skipping customer email (domain not verified)");
    return {
      sent: false,
      error: "Customer email skipped in testing mode. Verify domain to send to customers.",
      from: fromEmail,
      to: customerEmail,
      type: "customer",
    };
  }

  if (!apiKey) {
    return {
      sent: false,
      error: "RESEND_API_KEY not configured",
      from: fromEmail,
      to: customerEmail,
      type: "customer",
    };
  }

  try {
    const resend = new Resend(apiKey);

    const { data: responseData, error } = await resend.emails.send({
      from: fromEmail,
      to: [customerEmail],
      subject: `Radhe Radhe! We received your Braj Yatra enquiry`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #1e3a5f, #2c5282); padding: 20px; border-radius: 8px 8px 0 0; text-align: center;">
            <h1 style="color: #ffd700; margin: 0; font-size: 24px;">Radhe Radhe!</h1>
            <p style="color: white; margin: 8px 0 0; font-size: 16px;">Your enquiry has been received</p>
          </div>
          <div style="background: #f9fafb; padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
            <p style="color: #374151; margin-bottom: 16px;">
              Dear ${data.name},<br><br>
              Thank you for your interest in Braj Yatra with Shree Shyam Tour & Travels.
              We have received your enquiry and our team will contact you within 15 minutes.
            </p>
            <div style="background: white; padding: 16px; border-radius: 6px; border: 1px solid #e5e7eb; margin-bottom: 16px;">
              <p style="margin: 0 0 8px; color: #6b7280; font-size: 13px;">Your enquiry details:</p>
              <p style="margin: 4px 0; color: #374151;"><strong>Pickup:</strong> ${data.pickup}</p>
              <p style="margin: 4px 0; color: #374151;"><strong>Drop:</strong> ${data.drop}</p>
              ${data.yatraPackage ? `<p style="margin: 4px 0; color: #374151;"><strong>Package:</strong> ${data.yatraPackage}</p>` : ""}
              ${data.pickupDate ? `<p style="margin: 4px 0; color: #374151;"><strong>Date:</strong> ${data.pickupDate}</p>` : ""}
              ${data.passengers ? `<p style="margin: 4px 0; color: #374151;"><strong>Pilgrims:</strong> ${data.passengers}</p>` : ""}
            </div>
            <div style="text-align: center; margin-top: 20px;">
              <p style="color: #6b7280; font-size: 14px; margin-bottom: 12px;">
                For instant confirmation, contact us:
              </p>
              <a href="https://wa.me/918319710872" style="display: inline-block; background: #25d366; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; margin: 0 4px;">
                WhatsApp
              </a>
              <a href="tel:+918319710872" style="display: inline-block; background: #1e3a5f; color: white; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; margin: 0 4px;">
                Call Now
              </a>
            </div>
          </div>
          <p style="color: #9ca3af; font-size: 12px; text-align: center; margin-top: 16px;">
            Shree Shyam Tour & Travels<br>
            Vrindavan, Mathura, Uttar Pradesh — 281121<br>
            Open 24x7 — Braj never sleeps
          </p>
        </div>
      `,
    });

    if (error) {
      console.error("[email] Customer email error:", error);
      return {
        sent: false,
        error: `Resend: ${error.name} — ${error.message}`,
        from: fromEmail,
        to: customerEmail,
        type: "customer",
      };
    }

    console.log("[email] ✅ Customer email sent! ID:", responseData?.id, "To:", customerEmail);
    return {
      sent: true,
      messageId: responseData?.id,
      from: fromEmail,
      to: customerEmail,
      type: "customer",
    };
  } catch (err: any) {
    console.error("[email] Customer email failed:", err);
    return {
      sent: false,
      error: err?.message || "Unknown error",
      from: fromEmail,
      to: customerEmail,
      type: "customer",
    };
  }
}

/**
 * ============================================================================
 *  SEND BOTH EMAILS — Customer + Owner
 * ============================================================================
 * Returns DualEmailResult with status of both emails.
 */
export async function sendEnquiryEmail(data: EnquiryEmailData): Promise<DualEmailResult> {
  // Send both emails in parallel
  const [customerResult, ownerResult] = await Promise.all([
    sendCustomerEmail(data),
    sendOwnerEmail(data),
  ]);

  return {
    customer: customerResult,
    owner: ownerResult,
  };
}
