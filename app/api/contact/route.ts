import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  contactFormSchema,
  formatContactPhoneNumber,
  getContactFieldErrorsFromIssues,
} from "@/src/components/home/contact/contact-schema";

// Rate limiting map: ip -> { count: number, resetTime: number }
const contactAttempts = new Map<string, { count: number; resetTime: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0].trim() : req.headers.get("x-real-ip") || "127.0.0.1";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = contactAttempts.get(ip);
  if (!record || now > record.resetTime) {
    contactAttempts.set(ip, { count: 1, resetTime: now + WINDOW_MS });
    return true;
  }
  if (record.count >= MAX_ATTEMPTS) return false;
  record.count += 1;
  return true;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const DEFAULT_FROM = "CodeSolverTech Leads <onboarding@resend.dev>";

export async function POST(req: Request) {
  try {
    // 1. Rate limiting
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please wait a few minutes before submitting again." },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Request body must be valid JSON." },
        { status: 400 }
      );
    }

    const validation = contactFormSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Please correct the highlighted fields.",
          fieldErrors: getContactFieldErrorsFromIssues(validation.error.issues),
        },
        { status: 400 }
      );
    }

    // 2. Input validation & sanitization
    const cleanName = validation.data.fullName.replace(/[\r\n]/g, "");
    const cleanEmail = validation.data.email;
    const cleanMessage = validation.data.message;
    const cleanPhone = formatContactPhoneNumber(
      validation.data.phone,
      validation.data.phoneCountry
    );
    const cleanRef = validation.data.referenceLink.replace(/[\r\n]/g, "");

    // 3. Credentials check
    const resendApiKey = process.env.RESEND_API_KEY;
    const emailTo = process.env.EMAIL_TO || "jeromemondol11@gmail.com";
    const fromEmail = process.env.RESEND_FROM || DEFAULT_FROM;

    if (!resendApiKey) {
      return NextResponse.json(
        { success: false, error: "Email server configuration is incomplete. Please check RESEND_API_KEY." },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);

    // 4. Sanitized content & metadata
    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safePhone = escapeHtml(cleanPhone);
    const safeRef = escapeHtml(cleanRef);
    const safeMessage = escapeHtml(cleanMessage);
    const safeIp = escapeHtml(ip);

    const initials =
      cleanName
        .split(/\s+/)
        .map((p) => p[0])
        .filter(Boolean)
        .slice(0, 2)
        .join("")
        .toUpperCase() || "CL";

    const phoneDigits = cleanPhone.replace(/[^0-9]/g, "");
    const hasPhone = phoneDigits.length >= 7;

    const formattedDate = new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "short",
    });

    // 5. Stunning High-Tech Dark Studio HTML Email Template
    const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>New Client Inquiry • CodeSolverTech</title>
      </head>
      <body style="margin: 0; padding: 36px 12px; background-color: #070a12; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #e2e8f0; -webkit-font-smoothing: antialiased;">
        
        <table border="0" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td align="center">
              
              <!-- Main Email Card -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #0d1322; border-radius: 20px; overflow: hidden; border: 1px solid #1e293b; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);">
                
                <!-- Glowing Cyan-to-Purple Accent Top Bar -->
                <tr>
                  <td height="4" style="background: linear-gradient(90deg, #00e5ff 0%, #3b82f6 50%, #a855f7 100%); font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>

                <!-- Header Block -->
                <tr>
                  <td style="padding: 32px 32px 24px; background: #090e1a; border-bottom: 1px solid #172033;">
                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td>
                          <div style="font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">
                            CodeSolver<span style="color: #00e5ff;">Tech</span>
                          </div>
                          <div style="font-size: 12px; color: #94a3b8; margin-top: 4px;">
                            ⚡ Senior Engineering Pod Dispatch
                          </div>
                        </td>
                        <td align="right" style="vertical-align: top;">
                          <span style="display: inline-block; background-color: rgba(16, 185, 129, 0.15); border: 1px solid rgba(16, 185, 129, 0.4); color: #34d399; font-size: 11px; font-weight: 800; padding: 5px 12px; border-radius: 9999px; letter-spacing: 0.6px; text-transform: uppercase;">
                            🟢 LIVE LEAD
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Body Block -->
                <tr>
                  <td style="padding: 28px 32px;">

                    <!-- Client Identity Banner -->
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background: linear-gradient(135deg, rgba(14, 165, 233, 0.08) 0%, rgba(99, 102, 241, 0.08) 100%); border: 1px solid rgba(56, 189, 248, 0.25); border-radius: 16px; padding: 18px 20px; margin-bottom: 24px;">
                      <tr>
                        <td width="52" style="vertical-align: middle;">
                          <div style="width: 50px; height: 50px; border-radius: 14px; background: linear-gradient(135deg, #00e5ff 0%, #3b82f6 100%); color: #070a12; font-size: 19px; font-weight: 900; line-height: 50px; text-align: center;">
                            ${initials}
                          </div>
                        </td>
                        <td width="16">&nbsp;</td>
                        <td style="vertical-align: middle;">
                          <div style="font-size: 19px; font-weight: 800; color: #ffffff; letter-spacing: -0.3px;">
                            ${safeName}
                          </div>
                          <div style="font-size: 12px; color: #38bdf8; margin-top: 3px; font-weight: 600;">
                            ✨ Potential Client Inquiry • Received on ${formattedDate}
                          </div>
                        </td>
                      </tr>
                    </table>

                    <!-- Lead Information Pill Grid -->
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 20px;">
                      <tr>
                        <!-- Email Card -->
                        <td width="48%" style="background-color: #111a2e; border: 1px solid #1e2d4d; border-radius: 12px; padding: 14px 16px; vertical-align: top;">
                          <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #00e5ff; margin-bottom: 5px;">
                            ✉️ Work Email
                          </div>
                          <div style="font-size: 14px; font-weight: 700; color: #ffffff; word-break: break-all;">
                            <a href="mailto:${safeEmail}" style="color: #ffffff; text-decoration: none;">${safeEmail}</a>
                          </div>
                        </td>

                        <td width="4%">&nbsp;</td>

                        <!-- Phone / WhatsApp Card -->
                        <td width="48%" style="background-color: #111a2e; border: 1px solid #1e2d4d; border-radius: 12px; padding: 14px 16px; vertical-align: top;">
                          <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #34d399; margin-bottom: 5px;">
                            📱 Phone / WhatsApp
                          </div>
                          <div style="font-size: 14px; font-weight: 700;">
                            ${hasPhone
        ? `<a href="https://wa.me/${phoneDigits}" target="_blank" style="color: #34d399; text-decoration: none;">${safePhone} <span style="font-size: 11px; opacity: 0.8;">↗</span></a>`
        : `<span style="color: #64748b; font-weight: 500; font-size: 13px;">Not provided</span>`
      }
                          </div>
                        </td>
                      </tr>
                    </table>

                    <!-- Optional Figma / Reference Link Card -->
                    ${safeRef
        ? `
                    <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 20px;">
                      <tr>
                        <td style="background-color: #111a2e; border: 1px solid #29385c; border-radius: 12px; padding: 12px 16px;">
                          <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.8px; color: #a78bfa; margin-bottom: 4px;">
                            🔗 Figma / Reference Specification
                          </div>
                          <div style="font-size: 13px; font-weight: 600;">
                            <a href="${safeRef.startsWith("http") ? safeRef : "https://" + safeRef}" target="_blank" style="color: #c4b5fd; text-decoration: underline; word-break: break-all;">
                              ${safeRef}
                            </a>
                          </div>
                        </td>
                      </tr>
                    </table>
                    `
        : ""
      }

                    <!-- Project Message Box -->
                    <div style="margin-bottom: 28px;">
                      <div style="font-size: 11px; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px;">
                        📝 Project Requirements & Objectives:
                      </div>
                      <div style="background-color: #090e1a; border-left: 4px solid #00e5ff; border-top: 1px solid #1a2742; border-right: 1px solid #1a2742; border-bottom: 1px solid #1a2742; border-radius: 0 14px 14px 0; padding: 20px 22px; font-size: 14.5px; line-height: 1.75; color: #f1f5f9; white-space: pre-wrap; font-weight: 450;">
${safeMessage}
                      </div>
                    </div>

                    <!-- Instant Action CTAs -->
                    <table border="0" cellpadding="0" cellspacing="0" width="100%">
                      <tr>
                        <td align="center">
                          <table border="0" cellpadding="0" cellspacing="0">
                            <tr>
                              <!-- Reply Button -->
                              <td align="center" style="border-radius: 12px; background: linear-gradient(135deg, #00e5ff 0%, #0284c7 100%);">
                                <a href="mailto:${safeEmail}?subject=Re: CodeSolverTech Consultation" target="_blank" style="font-size: 14px; font-weight: 800; color: #020b14; text-decoration: none; padding: 13px 28px; display: inline-block; border-radius: 12px; letter-spacing: 0.2px;">
                                  ✉️ Reply via Email
                                </a>
                              </td>
                              ${hasPhone
        ? `
                              <td width="12">&nbsp;</td>
                              <!-- WhatsApp Button -->
                              <td align="center" style="border-radius: 12px; background-color: #10b981;">
                                <a href="https://wa.me/${phoneDigits}?text=Hi%20${encodeURIComponent(safeName.split(" ")[0])},%20thank%20you%20for%20contacting%20CodeSolverTech." target="_blank" style="font-size: 14px; font-weight: 800; color: #ffffff; text-decoration: none; padding: 13px 22px; display: inline-block; border-radius: 12px; letter-spacing: 0.2px;">
                                  💬 Chat on WhatsApp
                                </a>
                              </td>
                              `
        : ""
      }
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <!-- Footer Section -->
                <tr>
                  <td style="background-color: #090e1a; border-top: 1px solid #172033; padding: 22px 32px; text-align: center;">
                    <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; color: #94a3b8;">
                      CodeSolverTech Client Lead Dispatch System
                    </p>
                    <p style="margin: 0 0 6px; font-size: 11px; color: #64748b;">
                      Replying directly to this email will deliver straight to <strong>${safeEmail}</strong>.
                    </p>
                    <p style="margin: 0; font-size: 10px; color: #475569;">
                      Verified Client IP: <span style="font-family: monospace; color: #64748b;">${safeIp}</span> • © ${new Date().getFullYear()} CodeSolverTech
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>

      </body>
    </html>
    `;

    // 6. Send Email via Resend
    const { error: resendError } = await resend.emails.send({
      from: fromEmail,
      to: emailTo,
      replyTo: cleanEmail,
      subject: `🚀 [New Lead] ${cleanName} - CodeSolverTech`,
      text: `
============================================================
           NEW CLIENT INQUIRY - CODESOLVERTECH
============================================================
Client Name:      ${cleanName}
Email Address:    ${cleanEmail}
Phone / WhatsApp: ${cleanPhone || "Not provided"}
Reference Link:   ${cleanRef || "None"}
Submitted At:     ${formattedDate}
Client IP:        ${ip}
============================================================

PROJECT DETAILS & OBJECTIVES:
------------------------------------------------------------
${cleanMessage}
============================================================
* Click 'Reply' in your email client to respond to ${cleanName} directly.
      `,
      html: htmlContent,
    });

    if (resendError) {
      console.error("[Contact API Resend Error]:", resendError);
      return NextResponse.json(
        { success: false, error: "Could not send email. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your project inquiry has been sent successfully!",
    });
  } catch (error: unknown) {
    console.error("[Contact API Error]:", error);
    const msg = error instanceof Error ? error.message : "Failed to send email.";
    return NextResponse.json({ success: false, error: `Could not send email: ${msg}` }, { status: 500 });
  }
}
