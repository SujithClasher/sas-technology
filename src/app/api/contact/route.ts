import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getContactSettings, updateContactSettings } from "@/lib/cms-store";
import { contactSettingsSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const contact = await getContactSettings();
  return NextResponse.json({ contact });
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid contact settings.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const saved = await updateContactSettings(parsed.data);
    revalidatePath("/", "layout");
    return NextResponse.json({ contact: saved });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not save contact details.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
