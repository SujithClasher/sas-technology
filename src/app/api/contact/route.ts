import { NextResponse } from "next/server";
import { Resend } from "resend";
import { leadSchema } from "@/lib/validation";
import { SITE } from "@/data/site";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Check honeypot silently so bots receive a benign response without sending email
    if (typeof (body as Record<string, unknown>).website === "string" && (body as Record<string, string>).website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you. Your inquiry has been received.",
      });
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, phone, email, service, message } = parsed.data;

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO || SITE.email;
    const fromEmail =
      process.env.CONTACT_FROM || "Sas It Technology Website <onboarding@resend.dev>";

    if (!apiKey) {
      console.error("[contact] Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          ok: false,
          message: `Email delivery is not configured on this preview server yet. Please call or WhatsApp us on ${SITE.phoneDisplay}, or email ${SITE.email}.`,
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New Website Lead — ${service} (${name})`,
      text: [
        `New inquiry from ${SITE.name} website`,
        ``,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Service: ${service}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#0B102D;">
          <div style="background:#070F24;padding:24px 28px;border-radius:16px 16px 0 0;">
            <p style="margin:0;color:#FF6B2C;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">New Website Lead</p>
            <h1 style="margin:6px 0 0;color:#FFFFFF;font-size:20px;">${escapeHtml(service)}</h1>
          </div>
          <div style="border:1px solid #E4E7F0;border-top:none;padding:24px 28px;border-radius:0 0 16px 16px;">
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
              <tr><td style="padding:6px 0;color:#4B5568;width:110px;">Name</td><td style="padding:6px 0;font-weight:600;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding:6px 0;color:#4B5568;">Phone</td><td style="padding:6px 0;"><a href="tel:${escapeHtml(phone)}" style="color:#4F2FDA;">${escapeHtml(phone)}</a></td></tr>
              <tr><td style="padding:6px 0;color:#4B5568;">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(email)}" style="color:#4F2FDA;">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding:6px 0;color:#4B5568;">Service</td><td style="padding:6px 0;">${escapeHtml(service)}</td></tr>
            </table>
            <div style="margin-top:18px;padding:16px;background:#F7F8FA;border-radius:12px;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json(
        {
          ok: false,
          message: `We could not send your message right now. Please WhatsApp or call ${SITE.phoneDisplay}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks for reaching out. Our Sector 63, Noida team will respond shortly.",
    });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        message: `Something went wrong. Please reach us directly at ${SITE.phoneDisplay} or ${SITE.email}.`,
      },
      { status: 500 }
    );
  }
}
