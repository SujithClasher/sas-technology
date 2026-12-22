import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  getStorageInfo,
  getStore,
  replaceSnapshot,
  resetStore,
} from "@/lib/cms-store";
import type { CmsSnapshot } from "@/lib/cms-types";
import { cmsSnapshotSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const [snapshot, storage] = await Promise.all([getStore(), Promise.resolve(getStorageInfo())]);
  return NextResponse.json({ snapshot, storage });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { action?: string; snapshot?: unknown };
    if (body?.action === "reset") {
      const snapshot = await resetStore();
      revalidatePath("/", "layout");
      return NextResponse.json({ snapshot, storage: getStorageInfo() });
    }

    if (body?.action === "import") {
      const parsed = cmsSnapshotSchema.safeParse(body.snapshot);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error: parsed.error.issues[0]?.message || "Invalid backup JSON format.",
            issues: parsed.error.issues,
          },
          { status: 400 }
        );
      }
      const next = await replaceSnapshot({
        ...parsed.data,
        updatedAt: parsed.data.updatedAt || new Date().toISOString(),
      } as CmsSnapshot);
      revalidatePath("/", "layout");
      return NextResponse.json({ snapshot: next, storage: getStorageInfo() });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Could not process snapshot action.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
