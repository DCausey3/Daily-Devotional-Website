"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

const requiredLimits = { title: 160, body: 30000 };
const optionalLimits = {
  scripture_reference: 120,
  topic: 80,
  excerpt: 500,
  bible_translation: 40,
  before_read: 1500,
  take_with_you: 1500,
  reflection_question: 1000,
  passage_url: 500,
};

export async function updateDevotional(id: string, formData: FormData) {
  const supabase = await requireAdmin();
  const read = (key: string) => String(formData.get(key) ?? "").trim();
  const entries = Object.entries(requiredLimits).map(([key, max]) => {
    const text = read(key);
    if (!text || text.length > max) throw new Error(`Check the ${key} field.`);
    return [key, text];
  });
  const optionalEntries = Object.entries(optionalLimits).map(([key, max]) => {
    const text = read(key);
    if (text.length > max) throw new Error(`Check the ${key} field.`);
    return [key, text || null];
  });
  const publish = formData.get("intent") === "publish";
  const { error } = await supabase
    .from("devotionals")
    .update({
      ...Object.fromEntries(entries),
      prayer: read("prayer").slice(0, 3000) || null,
      ...Object.fromEntries(optionalEntries),
      ...(publish ? { status: "published", published_at: new Date().toISOString() } : {}),
    })
    .eq("id", id);
  if (error) throw new Error(`Could not save the devotional: ${error.message}`);
  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function deleteDevotional(id: string) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("devotionals").delete().eq("id", id);
  if (error) throw new Error(`Could not delete the devotional: ${error.message}`);
  revalidatePath("/", "layout");
  redirect("/admin");
}
