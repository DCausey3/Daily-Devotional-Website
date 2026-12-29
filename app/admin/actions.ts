"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export async function markPrayerRequestRead(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("prayer_requests")
    .update({ read_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(`Could not mark the prayer request read: ${error.message}`);
  revalidatePath("/admin");
}
