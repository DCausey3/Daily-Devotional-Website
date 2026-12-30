import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteDevotional, updateDevotional } from "../actions";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

const fields = [
  ["title", "Title", 160, 1],
  ["scripture_reference", "Scripture reference (optional)", 120, 1],
  ["topic", "Topic (optional)", 80, 1],
  ["excerpt", "Short summary (optional)", 500, 3],
  ["body", "Devotional", 30000, 14],
  ["prayer", "Closing prayer (optional)", 3000, 3],
  ["bible_translation", "Bible translation", 40, 1],
  ["before_read", "Before you read", 1500, 3],
  ["take_with_you", "Take it with you", 1500, 3],
  ["reflection_question", "Reflect on this", 1000, 3],
  ["passage_url", "Full passage link", 500, 1],
] as const;

export default async function EditDevotional({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await requireAdmin();
  const { data } = await supabase.from("devotionals").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();

  return (
    <main className="mx-auto max-w-[800px] space-y-5 px-5 py-8">
      <Link href="/admin" className="text-sm underline">Back to dashboard</Link>
      <h1 className="font-serif text-3xl text-[#173b35]">Edit devotional</h1>
      <form action={updateDevotional.bind(null, id)} className="admin-card space-y-5">
        {fields.map(([name, label, max, rows]) => (
          <label key={name} className="form-label block">
            {label}
            <textarea
              name={name}
              rows={rows}
              maxLength={max}
              required={name === "title" || name === "body"}
              defaultValue={data[name] ?? ""}
              className="field mt-2"
            />
          </label>
        ))}
        <div className="flex flex-wrap gap-3">
          <button className="btn-primary">Save changes</button>
          {data.status === "draft" && (
            <button name="intent" value="publish" className="btn-secondary">Save and publish</button>
          )}
        </div>
      </form>
      <form action={deleteDevotional.bind(null, id)} className="admin-card space-y-3">
        <label className="flex gap-2 text-sm">
          <input type="checkbox" required /> Delete this devotional and its email history
        </label>
        <button className="btn-secondary">Delete</button>
      </form>
    </main>
  );
}
