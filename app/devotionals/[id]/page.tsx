import { notFound } from "next/navigation";
import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import SiteHeader from "@/components/site-header";
import { createClient } from "@/utils/supabase/server";
import { isLocalPreview } from "@/lib/local-preview";
import { previewDevotionals } from "@/lib/local-preview-data";
import DevotionalPlaceholder from "@/components/devotional-placeholder";
import DevotionalPhoto from "@/components/devotional-photo";

export const dynamic = "force-dynamic";

export default async function DevotionalPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let devotion;
  let siblings: typeof previewDevotionals = [];
  if (isLocalPreview()) {
    devotion = previewDevotionals.find((item) => item.id === id);
    siblings = previewDevotionals;
  } else {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { data, error } = await supabase
      .from("devotionals")
      .select("*")
      .eq("id", id)
      .eq("status", "published")
      .maybeSingle();
    if (error) throw new Error(`Could not load the devotional: ${error.message}`);
    devotion = data;
    if (devotion) {
      const { data: allDevotions } = await supabase
        .from("devotionals")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false });
      siblings = (allDevotions ?? []) as typeof previewDevotionals;
    }
  }
  if (!devotion) notFound();
  const index = siblings.findIndex((item) => item.id === devotion.id);
  const previous = index >= 0 ? siblings[index + 1] : undefined;
  const next = index > 0 ? siblings[index - 1] : undefined;
  const related = siblings
    .filter((item) => devotion.topic && item.id !== devotion.id && item.topic === devotion.topic)
    .slice(0, 2);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-[820px] px-5 py-14 md:py-20">
        <Link
          href="/devotionals"
          className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-[#52635d]"
        >
          <ArrowLeft size={16} /> Back to devotionals
        </Link>
        <header className="text-center">
          <p className="eyebrow">
            {new Date(devotion.published_at ?? devotion.created_at).toLocaleDateString("en-US", {
              dateStyle: "long",
              timeZone: "America/Chicago",
            })}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-tight text-[#173b35] md:text-7xl">
            {devotion.title}
          </h1>
          {devotion.scripture_reference && (
            <p className="mx-auto mt-6 flex items-center justify-center gap-2 text-sm font-bold text-[#a47c24]">
              <BookOpen size={16} /> {devotion.scripture_reference}
            </p>
          )}
          <div className="mx-auto mt-7 h-px w-16 bg-[#c9a95c]" />
        </header>
        <figure className="mt-10 overflow-hidden rounded-2xl border border-[#c9a95c]/30 bg-[#f7eee2]">
          {devotion.photo_url ? (
            <DevotionalPhoto
              src={devotion.photo_url}
              alt={devotion.photo_alt || devotion.title}
              width={devotion.photo_width}
              height={devotion.photo_height}
              className="min-h-64 p-3 md:min-h-80"
              maxHeightClassName="max-h-[70vh]"
            />
          ) : (
            <DevotionalPlaceholder title={devotion.title} className="h-[320px] md:h-[430px]" />
          )}
        </figure>
        {devotion.before_read && (
          <section className="mt-10 rounded-2xl border border-[#c9a95c]/30 bg-[#fffaf1] px-6 py-7">
            <p className="eyebrow">Before You Read</p>
            <p className="mt-3 font-serif text-xl leading-8 text-[#40574f]">{devotion.before_read}</p>
          </section>
        )}
        {devotion.bible_translation && (
          <p className="mt-5 text-center text-xs font-bold uppercase tracking-widest text-[#7a827d]">
            Scripture reference · {devotion.bible_translation}
          </p>
        )}
        {devotion.passage_url && (
          <div className="mt-4 text-center">
            <a href={devotion.passage_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-[#173b35] underline underline-offset-4">
              Read the full passage <ArrowRight size={15} />
            </a>
          </div>
        )}
        {devotion.excerpt && (
          <p className="mt-8 font-serif text-2xl leading-9 text-[#40574f]">{devotion.excerpt}</p>
        )}
        <article className="prose-devotional mt-10">
          {devotion.body.split(/\n{2,}/).map((paragraph: string, index: number) => (
            <p key={index}>{paragraph}</p>
          ))}
        </article>
        {devotion.take_with_you && (
          <section className="mt-8 rounded-2xl border border-[#173b35]/10 bg-[#edf1ea] p-7">
            <p className="eyebrow">Take It With You</p>
            <p className="mt-3 leading-7 text-[#40574f]">{devotion.take_with_you}</p>
          </section>
        )}
        {devotion.reflection_question && (
          <section className="mt-6 rounded-2xl border border-[#d6ad52]/30 bg-[#fff8e9] p-7">
            <p className="eyebrow">Reflect On This</p>
            <p className="mt-3 font-serif text-xl leading-8 text-[#40574f]">{devotion.reflection_question}</p>
          </section>
        )}
        {devotion.prayer && (
          <section className="mt-8 rounded-2xl bg-[#173b35] p-8 text-white md:p-10">
            <p className="text-xs font-bold tracking-widest text-[#d7bd79] uppercase">A Prayer for Today</p>
            <p className="mt-5 font-serif text-xl leading-8 text-white/90">{devotion.prayer}</p>
          </section>
        )}
fg        <p className="mt-8 text-sm font-bold text-[#52635d]">Written and shared by Pastor K</p>
        {(previous || next) && (
          <nav className="mt-10 grid gap-4 border-t border-[#173b35]/10 pt-7 sm:grid-cols-2" aria-label="Devotional navigation">
            {next ? <Link href={`/devotionals/${next.id}`} className="rounded-xl border border-[#173b35]/10 p-4"><span className="text-xs text-[#7a827d]">Next</span><span className="mt-1 block font-serif text-xl text-[#173b35]">{next.title}</span></Link> : <span />}
            {previous ? <Link href={`/devotionals/${previous.id}`} className="rounded-xl border border-[#173b35]/10 p-4 text-right"><span className="text-xs text-[#7a827d]">Previous</span><span className="mt-1 block font-serif text-xl text-[#173b35]">{previous.title}</span></Link> : null}
          </nav>
        )}
        {related.length > 0 && (
          <section className="mt-12">
            <p className="eyebrow">Continue Reading</p>
            <h2 className="mt-2 font-serif text-3xl text-[#173b35]">Related devotionals</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.id} href={`/devotionals/${item.id}`} className="rounded-xl border border-[#173b35]/10 p-5 hover:border-[#c9a95c]">
                  <p className="text-xs font-bold text-[#a47c24]">{item.topic}</p>
                  <p className="mt-2 font-serif text-xl text-[#173b35]">{item.title}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
