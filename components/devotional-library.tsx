"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import type { Devotional } from "@/lib/database.types";
import DevotionalPlaceholder from "@/components/devotional-placeholder";
import DevotionalPhoto from "@/components/devotional-photo";

const categories = [
  "Faith & Trust",
  "Hope & Purpose",
  "Love & Forgiveness",
  "Peace & Healing",
  "Prayer & Worship",
  "Spiritual Growth",
];

export default function DevotionalLibrary({
  devotionals,
  initialTopic = "",
}: {
  devotionals: Devotional[];
  initialTopic?: string;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialTopic ? (categories.find((item) => item.includes(initialTopic)) ?? "All") : "All");
  const [month, setMonth] = useState("All");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return devotionals.filter((devotion) => {
      const text = [devotion.title, devotion.scripture_reference, devotion.topic, devotion.excerpt]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      const matchesQuery = !normalized || text.includes(normalized);
      const matchesCategory = category === "All" || text.includes(category.split(" & ")[0].toLowerCase());
      const date = new Date(devotion.published_at ?? devotion.created_at);
      const matchesMonth =
        month === "All" ||
        `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}` === month;
      return matchesQuery && matchesCategory && matchesMonth;
    });
  }, [category, devotionals, month, query]);

  const months = useMemo(() => {
    return Array.from(
      new Map(
        devotionals.map((devotion) => {
          const date = new Date(devotion.published_at ?? devotion.created_at);
          const value = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
          const label = date.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
          return [value, label];
        }),
      ),
    );
  }, [devotionals]);

  return (
    <section className="mx-auto max-w-[1100px] px-5 py-12">
      <div className="mb-8 grid gap-3 rounded-2xl border border-[#173b35]/10 bg-white p-4 shadow-[0_10px_30px_rgba(45,63,57,0.05)] md:grid-cols-[1fr_220px_180px]">
        <label className="relative">
          <span className="sr-only">Search devotionals</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7d8a84]" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title or Scripture" className="field pl-10" />
        </label>
        <label>
          <span className="sr-only">Filter by category</span>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="field">
            <option>All</option>
            {categories.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span className="sr-only">Filter by month</span>
          <select value={month} onChange={(event) => setMonth(event.target.value)} className="field">
            <option value="All">All dates</option>
            {months.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>

      {filtered.length ? (
        <div className="grid gap-8 md:grid-cols-2">
          {filtered.map((devotion) => (
            <article key={devotion.id} className="group overflow-hidden rounded-2xl border border-[#173b35]/10 bg-white transition-transform duration-200 hover:-translate-y-1">
              {devotion.photo_url ? (
                <DevotionalPhoto
                  src={devotion.photo_url}
                  alt={devotion.photo_alt || devotion.title}
                  width={devotion.photo_width}
                  height={devotion.photo_height}
                  className="min-h-56 bg-[#f7f4eb] p-3"
                  maxHeightClassName="max-h-[350px]"
                />
              ) : (
                <DevotionalPlaceholder title={devotion.title} className="h-56" />
              )}
              <div className="p-6">
                {devotion.topic && <p className="text-xs font-bold uppercase tracking-wide text-[#7a827d]">{devotion.topic}</p>}
                <p className="mt-2 text-xs font-semibold text-[#a47c24]">
                  {new Date(devotion.published_at ?? devotion.created_at).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "America/Chicago" })}
                </p>
                <h2 className="mt-3 font-serif text-3xl text-[#173b35]">
                  <Link href={`/devotionals/${devotion.id}`} className="hover:text-[#a47c24]">{devotion.title}</Link>
                </h2>
                {devotion.scripture_reference && <p className="mt-2 text-sm font-bold text-[#a47c24]">{devotion.scripture_reference}</p>}
                {devotion.excerpt && <p className="mt-4 leading-7 text-[#59645e]">{devotion.excerpt}</p>}
                <Link href={`/devotionals/${devotion.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#173b35]">
                  Read devotional <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#c9a95c]/70 bg-[#fffaf1] px-6 py-12 text-center">
          {devotionals.length ? (
            <>
              <p className="font-serif text-2xl text-[#173b35]">No devotionals match these filters yet.</p>
              <p className="mt-3 text-[#59645e]">Try a broader search or explore the full devotional library.</p>
              <button type="button" onClick={() => { setQuery(""); setCategory("All"); setMonth("All"); }} className="btn-secondary mt-5">
                Clear filters
              </button>
            </>
          ) : (
            <>
              <p className="font-serif text-2xl text-[#173b35]">Encouraging devotionals are coming soon.</p>
              <p className="mt-3 text-[#59645e]">
                In the meantime, take heart—God&apos;s Word is a steady light for every season.
              </p>
              <Link href="/prayer-request" className="btn-primary mt-5">
                Share a prayer request
              </Link>
            </>
          )}
        </div>
      )}
    </section>
  );
}
