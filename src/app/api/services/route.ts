import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import type { ServiceItem } from "@/data/services";
import { getServices, upsertService } from "@/lib/cms-store";
import { serviceSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const services = await getServices();
  return NextResponse.json({ services });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid service details.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const saved = await upsertService(parsed.data as ServiceItem);
    revalidatePath("/", "layout");
    return NextResponse.json({ service: saved }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not create service.";
    const status = message.includes("already exists") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
