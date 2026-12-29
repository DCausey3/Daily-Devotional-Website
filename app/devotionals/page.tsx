import Link from "next/link";
import { cookies } from "next/headers";
import SiteHeader from "@/components/site-header";
import { createClient } from "@/utils/supabase/server";
import type { Devotional } from "@/lib/database.types";
import { isLocalPreview } from "@/lib/local-preview";
import { previewDevotionals } from "@/lib/local-preview-data";
import DevotionalLibrary from "@/components/devotional-library";

export const dynamic = "force-dynamic";

export default async function DevotionalsPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const params = await searchParams;
  let devotions: Devotional[];
  if (isLocalPreview()) {
    devotions = previewDevotionals;
  } else {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data, error } = await supabase
      .from("devotionals")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });
    if (error) throw new Error(`Could not load the devotional archive: ${error.message}`);
    devotions = (data ?? []) as Devotional[];
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#173b35] px-5 py-16 text-center text-white">
          <p className="eyebrow text-[#d7bd79]">Return to the well</p>
          <h1 className="mt-4 font-serif text-5xl md:text-6xl">Devotional archive</h1>
          <p className="mx-auto mt-4 max-w-xl text-white/65">
            Explore daily reflections by topic, scripture, or season.
          </p>
        </section>
        <DevotionalLibrary devotionals={devotions} initialTopic={params.topic} />
      </main>
    </>
  );
}
