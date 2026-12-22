import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import type { ServiceItem } from "@/data/services";
import { deleteService, getServiceBySlug, upsertService } from "@/lib/cms-store";
import { serviceSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }
  return NextResponse.json({ service });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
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

    const saved = await upsertService(parsed.data as ServiceItem, slug);
    revalidatePath("/", "layout");
    return NextResponse.json({ service: saved });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update service.";
    const status = message.includes("already exists") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const removed = await deleteService(slug);
  if (!removed) {
    return NextResponse.json({ error: "Service not found." }, { status: 404 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ deleted: true, slug });
}
