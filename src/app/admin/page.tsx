import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { getStorageInfo, getStore } from "@/lib/cms-store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [snapshot, storage] = await Promise.all([
    getStore(),
    Promise.resolve(getStorageInfo()),
  ]);

  return <AdminDashboard initialSnapshot={snapshot} initialStorage={storage} />;
}
