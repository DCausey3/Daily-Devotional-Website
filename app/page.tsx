import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, BookOpen, Heart } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SubscribeForm from "@/components/subscribe-form";
import { createClient } from "@/utils/supabase/server";
import type { Devotional } from "@/lib/database.types";
import { isLocalPreview } from "@/lib/local-preview";
import { previewDevotionals } from "@/lib/local-preview-data";
import DevotionalPlaceholder from "@/components/devotional-placeholder";

export const dynamic = "force-dynamic";

export default async function HomePage() {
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
      .order("published_at", { ascending: false })
      .limit(6);
    if (error) throw new Error(`Could not load published devotionals: ${error.message}`);
    devotions = (data ?? []) as Devotional[];
  }

  const today = devotions[0];
  const recent = devotions.filter((devotion) => devotion.id !== today?.id);

  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative overflow-hidden bg-[#12333a] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(215,182,107,.16),transparent_28%),linear-gradient(135deg,#12333a_0%,#173f43_100%)]" />
          <div className="relative mx-auto grid min-h-[560px] max-w-[1200px] items-center gap-8 px-5 py-14 md:px-8 lg:grid-cols-[1.08fr_.92fr] lg:py-16">
            <div className="relative z-10 max-w-[650px]">
              <p className="text-xs font-bold tracking-[0.28em] text-[#d7b66b] uppercase">
                Faith • Hope • Encouragement
              </p>
              <h1 className="mt-5 max-w-[620px] font-serif text-5xl leading-[1.02] text-[#fffaf0] md:text-7xl">
                Walk in Faith, <em className="font-serif text-[#d7b66b]">Live in His Grace</em>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-white/78 md:text-lg">
                A little time in His Word can change the way you see everything. Find encouragement,
                discover Scripture, and grow closer to Christ one day at a time.
              </p>
              <Link href={today ? `/devotionals/${today.id}` : "/devotionals"} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#d7b66b] px-6 py-3.5 text-sm font-bold text-[#173b35] shadow-[0_12px_30px_rgba(0,0,0,.18)]">
                {today ? "Read Today's Devotional" : "Explore the Devotional Library"} <ArrowRight size={17} />
              </Link>
            </div>
            <div className="relative mx-auto h-[390px] w-full max-w-[430px] lg:h-[500px]">
              <div className="absolute inset-x-5 bottom-0 top-8 overflow-hidden rounded-[180px_180px_26px_26px] border border-[#d7b66b]/70 bg-[#f7ead2] shadow-[0_24px_60px_rgba(3,24,28,.28)]">
                {today?.photo_url ? (
                  <Image
                    src={today.photo_url}
                    alt={today.photo_alt || "Pastor K devotional portrait"}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 430px"
                    className="object-cover"
                  />
                ) : (
                  <Image
                    src="/1795133283446.png"
                    alt="Illustrated portrait of Pastor K"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 430px"
                    className="object-contain"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(transparent,rgba(18,51,58,.16))]" />
              </div>
            </div>
          </div>
          <svg
            className="absolute inset-x-0 bottom-0 h-5 w-full text-[#d7b66b]"
            viewBox="0 0 1440 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 24 C180 8, 360 36, 540 20 C720 4, 900 36, 1080 20 C1260 8, 1380 24, 1440 18" fill="none" stroke="currentColor" strokeWidth="3" />
          </svg>
        </section>

        <section className="border-b border-[#173b35]/10 bg-[#f7f1df]">
          <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-8 md:grid-cols-[.72fr_1.28fr] md:items-center md:px-8">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#a47c24] uppercase">Stay Connected</p>
              <h2 className="mt-2 font-serif text-3xl text-[#173b35]">A word for your week</h2>
            </div>
            <SubscribeForm />
          </div>
        </section>

        <section className="bg-[#f9f6ed] px-5 py-16 md:px-8 md:py-20">
          <div className="mx-auto max-w-[1200px]">
            {today ? (
              <div className="grid gap-8 lg:grid-cols-[1.45fr_.55fr]">
                <article className="overflow-hidden rounded-[24px] border border-[#173b35]/10 bg-white shadow-[0_16px_45px_rgba(23,59,53,.08)]">
                  <div className="relative h-72 bg-[#e7dec8] md:h-[390px]">
                    {today.photo_url ? (
                      <Image src={today.photo_url} alt={today.photo_alt || today.title} fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" />
                    ) : (
                      <DevotionalPlaceholder title={today.title} className="absolute inset-0" />
                    )}
                  </div>
                  <div className="p-6 md:p-8">
                    <p className="text-xs font-bold tracking-[0.16em] text-[#a47c24] uppercase">
                      {new Date(today.published_at ?? today.created_at).toLocaleDateString("en-US", {
                        dateStyle: "long",
                        timeZone: "America/Chicago",
                      })}
                    </p>
                    <h2 className="mt-3 font-serif text-4xl text-[#173b35] md:text-5xl">{today.title}</h2>
                    {today.scripture_reference && (
                      <p className="mt-4 flex items-center gap-2 text-sm font-bold text-[#a47c24]">
                        <BookOpen size={17} /> {today.scripture_reference}
                      </p>
                    )}
                    {today.excerpt && (
                      <p className="mt-5 max-w-2xl font-serif text-xl leading-8 text-[#59645e]">{today.excerpt}</p>
                    )}
                    <Link href={`/devotionals/${today.id}`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#173b35] px-5 py-3 text-sm font-bold text-white">
                      Read Today&apos;s Devotional <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
                <aside className="flex min-h-[260px] flex-col justify-between rounded-[24px] border border-[#d7b66b]/50 bg-[#173b35] p-7 text-white shadow-[0_16px_45px_rgba(23,59,53,.12)]">
                  <div>
                    <p className="text-xs font-bold tracking-[0.18em] text-[#d7b66b] uppercase">Explore More</p>
                    <h3 className="mt-4 font-serif text-3xl">Keep walking with God</h3>
                    <p className="mt-4 leading-7 text-white/72">
                      Browse Scripture-rooted encouragement for every season.
                    </p>
                  </div>
                  <Link href="/devotionals" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#d7b66b]">
                    Explore devotionals <ArrowRight size={16} />
                  </Link>
                </aside>
              </div>
            ) : (
              <div className="rounded-[24px] border border-[#d7b66b]/40 bg-white px-6 py-14 text-center">
                <p className="text-xs font-bold tracking-[0.18em] text-[#a47c24] uppercase">Today&apos;s Devotional</p>
                <h2 className="mt-3 font-serif text-4xl text-[#173b35]">A fresh devotional is on the way.</h2>
                <p className="mt-4 text-[#59645e]">
                  God is faithful in every season. Check back soon for encouragement rooted in His Word.
                </p>
                <Link href="/prayer-request" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#173b35] px-5 py-3 text-sm font-bold text-white">
                  Share a prayer request <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="bg-[#eef0e8] px-5 py-16 md:px-8">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.18em] text-[#a47c24] uppercase">Continue Reading</p>
                <h2 className="mt-3 font-serif text-4xl text-[#173b35]">Recent Devotionals</h2>
              </div>
              <Link href="/devotionals" className="hidden items-center gap-2 text-sm font-bold text-[#173b35] sm:flex">
                View all <ArrowRight size={16} />
              </Link>
            </div>
            {recent.length ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {recent.slice(0, 3).map((devotion) => (
                  <article key={devotion.id} className="rounded-[20px] border border-[#173b35]/10 bg-[#fffdf8] p-6 shadow-[0_10px_30px_rgba(23,59,53,.05)] transition-transform duration-200 hover:-translate-y-1">
                    {devotion.photo_url ? (
                      <div className="relative mb-5 h-44 overflow-hidden rounded-xl">
                        <Image src={devotion.photo_url} alt={devotion.photo_alt || devotion.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                      </div>
                    ) : (
                      <DevotionalPlaceholder title={devotion.title} className="mb-5 h-44 rounded-xl" />
                    )}
                    {devotion.topic && (
                      <p className="inline-block rounded-full bg-[#e8d99f] px-3 py-1 text-[10px] font-bold tracking-wide text-[#66552c] uppercase">
                        {devotion.topic}
                      </p>
                    )}
                    <h3 className="mt-4 font-serif text-3xl leading-tight text-[#173b35]">
                      <Link href={`/devotionals/${devotion.id}`}>{devotion.title}</Link>
                    </h3>
                    {devotion.scripture_reference && (
                      <p className="mt-3 text-sm font-bold text-[#a47c24]">{devotion.scripture_reference}</p>
                    )}
                    {devotion.excerpt && <p className="mt-4 leading-7 text-[#59645e]">{devotion.excerpt}</p>}
                    <Link href={`/devotionals/${devotion.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#173b35]">
                      Read devotional <ArrowRight size={15} />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-[20px] border border-dashed border-[#c9a95c]/70 bg-[#fffaf1] px-6 py-10 text-center">
                <p className="font-serif text-2xl text-[#173b35]">More encouraging devotionals are coming soon.</p>
                <p className="mt-3 text-[#59645e]">
                  Until then, take a quiet moment to read Scripture, pray, and remember that God is with you.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="bg-[#f9f6ed] px-5 py-16 md:px-8">
          <div className="mx-auto grid max-w-[1200px] items-center gap-8 rounded-[24px] border border-[#d7b66b]/35 bg-white px-6 py-10 md:grid-cols-[.18fr_1fr_auto] md:px-10">
            <div className="grid size-16 place-items-center rounded-full bg-[#173b35] text-[#d7b66b]">
              <Heart size={28} />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#a47c24] uppercase">Prayer Request</p>
              <h2 className="mt-2 font-serif text-3xl text-[#173b35]">Let us pray with you.</h2>
              <p className="mt-2 text-[#59645e]">Share a request and know that you are not walking alone.</p>
            </div>
            <Link href="/prayer-request" className="inline-flex items-center justify-center gap-2 rounded-full border border-[#173b35]/20 px-5 py-3 text-sm font-bold text-[#173b35]">
              Share a request <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="bg-[#173b35] px-5 py-14 text-center text-white md:px-8">
          <p className="text-xs font-bold tracking-[0.22em] text-[#d7b66b] uppercase">Stay Rooted</p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Let&apos;s grow in faith together</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/72">
            Receive thoughtful devotionals, Scripture, encouragement, and reminders to keep growing
            in your relationship with Christ.
          </p>
          <div className="mx-auto mt-7 max-w-[760px]">
            <SubscribeForm />
          </div>
        </section>
      </main>
      <footer className="bg-[#0d2d31] px-5 py-8 text-center text-sm text-white/65">
        <p>Pastor K&apos;s Daily Devotional</p>
        <nav className="mt-4 flex flex-wrap justify-center gap-5" aria-label="Footer navigation">
          <Link href="/terms" className="underline underline-offset-4">Terms</Link>
          <Link href="/privacy" className="underline underline-offset-4">Privacy</Link>
          <Link href="/contact" className="underline underline-offset-4">Contact</Link>
        </nav>
      </footer>
    </>
  );
}
