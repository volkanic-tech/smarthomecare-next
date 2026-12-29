import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(input: string): string {
  return input.replace(/[\r\n]+/g, " ").trim();
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const subject =
      typeof body?.subject === "string" ? body.subject.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (
      name.length > 120 ||
      email.length > 254 ||
      phone.length > 40 ||
      subject.length > 150 ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "One or more fields exceed the maximum allowed length." },
        { status: 400 }
      );
    }

    const safeHeaderName = sanitizeHeaderValue(name);
    const safeHeaderEmail = sanitizeHeaderValue(email);
    const safeHeaderSubject = sanitizeHeaderValue(subject || "General Enquiry");
    const safePhoneDigits = phone.replace(/[^0-9+\-\s()]/g, "");

    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL || "info@smartcareservices.com.au";
    const formattedSubject = `[Smart Home Care Enquiry] ${safeHeaderSubject} - ${safeHeaderName}`;

    const timestamp = new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Hobart",
    });

    const textContent = `
New Contact Form Submission:

Sender Name: ${safeHeaderName}
Sender Email: ${safeHeaderEmail}
Phone Number: ${safePhoneDigits || "Not provided"}
Topic: ${safeHeaderSubject}

Message:
${message}

---
Sent from Smart Home Care Services Website (Contact Page)
Date: ${timestamp}
    `.trim();

    const htmlName = escapeHtml(safeHeaderName);
    const htmlEmail = escapeHtml(safeHeaderEmail);
    const htmlPhone = escapeHtml(safePhoneDigits);
    const htmlSubject = escapeHtml(safeHeaderSubject);
    const htmlMessage = escapeHtml(message);

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #0a9fe1, #f370ae); padding: 24px; color: #ffffff; text-align: center;">
          <h2 style="margin: 0; font-size: 24px;">New Website Enquiry</h2>
          <p style="margin: 4px 0 0 0; opacity: 0.9; font-size: 14px;">Smart Home Care Services Pty Ltd</p>
        </div>

        <div style="padding: 24px; background-color: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; width: 120px; color: #0a9fe1;">Name:</td>
              <td style="padding: 8px 0; color: #1f2937;">${htmlName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #0a9fe1;">Email:</td>
              <td style="padding: 8px 0;"><a href="mailto:${htmlEmail}" style="color: #0a9fe1; text-decoration: underline;">${htmlEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #0a9fe1;">Phone:</td>
              <td style="padding: 8px 0; color: #1f2937;">${htmlPhone ? `<a href="tel:${htmlPhone}" style="color: #1f2937; text-decoration: none;">${htmlPhone}</a>` : "Not provided"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #0a9fe1;">Topic:</td>
              <td style="padding: 8px 0; color: #1f2937;"><span style="background-color: #f3f4f6; padding: 4px 8px; border-radius: 4px; font-weight: 500;">${htmlSubject}</span></td>
            </tr>
          </table>

          <div style="margin-top: 16px; padding: 16px; background-color: #f9fafb; border-left: 4px solid #0a9fe1; border-radius: 4px;">
            <p style="margin: 0 0 8px 0; font-weight: bold; color: #374151;">Message:</p>
            <p style="margin: 0; white-space: pre-wrap; color: #4b5563;">${htmlMessage}</p>
          </div>
        </div>

        <div style="background-color: #f3f4f6; padding: 12px 24px; font-size: 12px; color: #6b7280; text-align: center; border-top: 1px solid #e5e7eb;">
          Received on ${escapeHtml(timestamp)} (Tasmania Time)
        </div>
      </div>
    `;

    console.log(`[Contact Form] Dispatching enquiry to: ${recipientEmail}`);

    let emailSent = false;

    // 1. Send via SMTP (Nodemailer) if configured
    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure:
            process.env.SMTP_SECURE === "true" ||
            Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from:
            process.env.SMTP_FROM ||
            `"${safeHeaderName} (via Website)" <${process.env.SMTP_USER}>`,
          to: recipientEmail,
          replyTo: safeHeaderEmail,
          subject: formattedSubject,
          text: textContent,
          html: htmlContent,
        });

        emailSent = true;
        console.log(`[Contact Form] Email sent via SMTP to ${recipientEmail}`);
      } catch (smtpErr) {
        console.error("[Contact Form] SMTP Error:", smtpErr);
      }
    }

    // 2. Fallback or primary: Send via Resend API if configured
    if (!emailSent && process.env.RESEND_API_KEY) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          },
          body: JSON.stringify({
            from:
              process.env.RESEND_FROM ||
              "Smart Home Care <onboarding@resend.dev>",
            to: [recipientEmail],
            reply_to: safeHeaderEmail,
            subject: formattedSubject,
            text: textContent,
            html: htmlContent,
          }),
        });

        if (resendRes.ok) {
          emailSent = true;
          console.log(
            `[Contact Form] Email sent via Resend to ${recipientEmail}`
          );
        } else {
          const resendData = await resendRes.json();
          console.error("[Contact Form] Resend Error:", resendData);
        }
      } catch (resendErr) {
        console.error("[Contact Form] Resend API Exception:", resendErr);
      }
    }

    const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      formattedSubject
    )}&body=${encodeURIComponent(textContent)}`;

    return NextResponse.json({
      success: true,
      emailSent,
      recipient: recipientEmail,
      message:
        "Your message has been sent successfully to info@smartcareservices.com.au.",
      mailtoUrl,
    });
  } catch (error) {
    console.error("[Contact Form] Error processing contact form:", error);
    return NextResponse.json(
      {
        error:
          "Failed to send message. Please try again or reach us at info@smartcareservices.com.au.",
      },
      { status: 500 }
    );
  }
}
