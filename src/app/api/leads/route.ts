import { NextResponse } from "next/server";
import { createLead, getLeads } from "@/lib/cms-store";
import { leadSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const leads = await getLeads();
  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Honeypot spam filter — quietly accept without persisting
    if (body && typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, filtered: true }, { status: 201 });
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check your form details.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const lead = await createLead({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      service: parsed.data.service,
      message: parsed.data.message,
      source: parsed.data.source || "Website Consultation Form",
    });

    return NextResponse.json({ ok: true, lead }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not save inquiry.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
