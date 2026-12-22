import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import type { WorkProject } from "@/data/work";
import { deleteProject, getProjectBySlug, upsertProject } from "@/lib/cms-store";
import { projectSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  return NextResponse.json({ project });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Invalid project details.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const saved = await upsertProject(parsed.data as WorkProject, slug);
    revalidatePath("/", "layout");
    return NextResponse.json({ project: saved });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not update project.";
    const status = message.includes("already exists") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const removed = await deleteProject(slug);
  if (!removed) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ deleted: true, slug });
}
