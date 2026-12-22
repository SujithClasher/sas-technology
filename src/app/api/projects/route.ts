import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import type { WorkProject } from "@/data/work";
import { getProjects, upsertProject } from "@/lib/cms-store";
import { projectSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  try {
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

    const saved = await upsertProject(parsed.data as WorkProject);
    revalidatePath("/", "layout");
    return NextResponse.json({ project: saved }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not create project.";
    const status = message.includes("already exists") ? 409 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
