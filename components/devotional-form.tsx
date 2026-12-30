"use client";

import { useEffect, useRef, useState } from "react";
import { useActionState } from "react";
import type { ChangeEvent } from "react";
import { Check, Eye, Send } from "lucide-react";
import { publishDevotional, sendTestDevotional } from "@/app/actions";
import type { FormState } from "@/lib/form-state";

const initialState: FormState = { message: "", success: false };
const emptyDraft = {
  title: "",
  scripture_reference: "",
  topic: "",
  excerpt: "",
  body: "",
  prayer: "",
  photo_alt: "",
  bible_translation: "",
  before_read: "",
  take_with_you: "",
  reflection_question: "",
  passage_url: "",
};
type Draft = typeof emptyDraft;

export default function DevotionalForm({ readOnly = false }: { readOnly?: boolean }) {
  const [fields, setFields] = useState<Draft>(emptyDraft);
  const [showPreview, setShowPreview] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [photoDimensions, setPhotoDimensions] = useState<{ width: number; height: number } | null>(null);
  const [photoReadError, setPhotoReadError] = useState("");
  const publishFormRef = useRef<HTMLFormElement>(null);
  const [state, publishAction, publishPending] = useActionState(publishDevotional, initialState);
  const [testState, testAction, testPending] = useActionState(sendTestDevotional, initialState);
  const updateField =
    (field: keyof Draft) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFields((current) => ({ ...current, [field]: event.target.value }));
    };

  useEffect(() => {
    if (state.success) {
      setFields(emptyDraft);
      setPhoto(null);
      setPhotoPreview("");
      setPhotoDimensions(null);
      setPhotoReadError("");
      setShowPreview(false);
      publishFormRef.current?.reset();
    }
  }, [state.success]);

  useEffect(() => {
    if (!photo) {
      setPhotoPreview("");
      setPhotoDimensions(null);
      setPhotoReadError("");
      return;
    }
    const url = URL.createObjectURL(photo);
    setPhotoPreview(url);
    let active = true;
    const image = new window.Image();
    image.onload = () => {
      if (!active) return;
      if (image.naturalWidth > 12000 || image.naturalHeight > 12000) {
        setPhotoReadError("Choose an image with dimensions no larger than 12,000 pixels per side.");
        setPhotoDimensions(null);
        return;
      }
      setPhotoDimensions({ width: image.naturalWidth, height: image.naturalHeight });
      setPhotoReadError("");
    };
    image.onerror = () => {
      if (!active) return;
      setPhotoReadError("The selected file could not be read as an image.");
      setPhotoDimensions(null);
    };
    image.src = url;
    return () => {
      active = false;
      URL.revokeObjectURL(url);
    };
  }, [photo]);

  return (
    <div className="mt-7 space-y-4">
      <form ref={publishFormRef} action={publishAction} className="admin-card space-y-5">
        <label className="form-label">
          Title
          <input
            name="title"
            value={fields.title}
            onChange={updateField("title")}
            required
            maxLength={160}
            className="field mt-2"
            disabled={readOnly}
          />
        </label>
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="form-label">
            Scripture reference <span className="font-normal text-[#77827c]">(optional)</span>
            <input
              name="scripture_reference"
              value={fields.scripture_reference}
              onChange={updateField("scripture_reference")}
              maxLength={120}
              placeholder="John 3:16"
              className="field mt-2"
              disabled={readOnly}
            />
          </label>
          <label className="form-label">
            Topic <span className="font-normal text-[#77827c]">(optional)</span>
            <input
              name="topic"
              value={fields.topic}
              onChange={updateField("topic")}
              maxLength={80}
              placeholder="Faith"
              className="field mt-2"
              disabled={readOnly}
            />
          </label>
        </div>
        <label className="form-label">
          Short summary <span className="font-normal text-[#77827c]">(optional)</span>
          <textarea
            name="excerpt"
            value={fields.excerpt}
            onChange={updateField("excerpt")}
            maxLength={500}
            rows={3}
            className="field mt-2"
            disabled={readOnly}
          />
        </label>
        <label className="form-label">
          Devotional
          <textarea
            name="body"
            value={fields.body}
            onChange={updateField("body")}
            required
            maxLength={30000}
            rows={10}
            className="field mt-2"
            disabled={readOnly}
          />
        </label>
        <label className="form-label">
          Closing prayer (optional)
          <textarea
            name="prayer"
            value={fields.prayer}
            onChange={updateField("prayer")}
            maxLength={3000}
            rows={3}
            className="field mt-2"
            disabled={readOnly}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="form-label">
            Add photo (optional)
            <input
              name="photo"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="field mt-2"
              disabled={readOnly}
              onChange={(event) => {
                setPhoto(event.target.files?.[0] ?? null);
                setPhotoDimensions(null);
                setPhotoReadError("");
              }}
              aria-describedby="photo-help"
            />
            <span id="photo-help" className="mt-2 block text-xs font-normal text-[#77827c]">
              JPG, PNG, or WebP. Maximum size: 5 MB. This photo appears on the devotional and in emails.
            </span>
          </label>
          <label className="form-label">
            Photo description for screen readers
            <input
              name="photo_alt"
              value={fields.photo_alt}
              onChange={updateField("photo_alt")}
              maxLength={200}
              placeholder="Pastor K praying with the congregation"
              className="field mt-2"
              disabled={readOnly}
            />
          </label>
        </div>
        {photoDimensions && (
          <>
            <input type="hidden" name="photo_width" value={photoDimensions.width} />
            <input type="hidden" name="photo_height" value={photoDimensions.height} />
          </>
        )}
        {photoReadError && <p role="alert" className="text-sm text-red-700">{photoReadError}</p>}
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="form-label">
            Bible translation
            <input name="bible_translation" value={fields.bible_translation} onChange={updateField("bible_translation")} maxLength={40} placeholder="NIV" className="field mt-2" disabled={readOnly} />
          </label>
          <label className="form-label">
            Full passage link (optional)
            <input name="passage_url" value={fields.passage_url} onChange={updateField("passage_url")} type="url" maxLength={500} placeholder="https://..." className="field mt-2" disabled={readOnly} />
          </label>
        </div>
        <label className="form-label">
          Before you read
          <textarea name="before_read" value={fields.before_read} onChange={updateField("before_read")} maxLength={1500} rows={3} className="field mt-2" disabled={readOnly} />
        </label>
        <label className="form-label">
          Take it with you
          <textarea name="take_with_you" value={fields.take_with_you} onChange={updateField("take_with_you")} maxLength={1500} rows={3} className="field mt-2" disabled={readOnly} />
        </label>
        <label className="form-label">
          Reflect on this
          <textarea name="reflection_question" value={fields.reflection_question} onChange={updateField("reflection_question")} maxLength={1000} rows={3} className="field mt-2" disabled={readOnly} />
        </label>
        {photoPreview && (
          <div className="overflow-hidden rounded-xl border border-[#173b35]/10 bg-[#f7f4eb] p-3">
            <img src={photoPreview} alt={fields.photo_alt || "Selected devotional photo preview"} className="max-h-72 w-full rounded-lg object-contain" />
          </div>
        )}
        <p className="text-sm text-[#77827c]">
          {readOnly
            ? "Connect Supabase to enable publishing and save devotionals."
            : "Publishing makes this devotional visible on the public site. SMS is currently disabled."}
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowPreview((visible) => !visible)}
          >
            <Eye size={16} /> {showPreview ? "Hide preview" : "Preview devotional"}
          </button>
          <button name="intent" value="draft" className="btn-secondary" disabled={publishPending || readOnly || (!!photo && !photoDimensions)}>
            Save draft
          </button>
          <button name="intent" value="publish" className="btn-secondary" disabled={publishPending || readOnly || (!!photo && !photoDimensions)}>
            Publish only
          </button>
          <button
            name="intent"
            value="email"
            className="btn-primary"
            disabled={publishPending || readOnly || (!!photo && !photoDimensions)}
            onClick={(event) => {
              if (!window.confirm("Publish and email all confirmed subscribers?")) event.preventDefault();
            }}
          >
            <Send size={16} /> {publishPending ? "Working..." : "Publish and email"}
          </button>
        </div>
        {state.message && (
          <p role={state.success ? "status" : "alert"} className="flex items-center gap-2 text-sm">
            {state.success && <Check size={17} />}
            {state.message}
          </p>
        )}
      </form>

      {showPreview && (
        <article className="admin-card">
          <p className="eyebrow">{fields.topic || "Topic"}</p>
          <h3 className="mt-2 font-serif text-3xl text-[#173b35]">
            {fields.title || "Devotional title"}
          </h3>
          <p className="mt-2 text-sm font-semibold text-[#a47c24]">
            {fields.scripture_reference || "Scripture reference"}
          </p>
          <p className="mt-5 font-medium text-[#29453f]">{fields.excerpt || "Short summary"}</p>
          <div className="mt-5 space-y-4 whitespace-pre-wrap leading-7 text-[#59645e]">
            {fields.body || "Your devotional preview will appear here as you write."}
          </div>
          {fields.prayer && (
            <div className="mt-6 border-t border-[#173b35]/10 pt-5">
              <p className="eyebrow">Closing prayer</p>
              <p className="mt-2 whitespace-pre-wrap leading-7 text-[#59645e]">{fields.prayer}</p>
            </div>
          )}
        </article>
      )}

      <form action={testAction} className="admin-card space-y-3">
        {Object.entries(fields).map(([name, value]) => (
          <input key={name} type="hidden" name={name} value={value} />
        ))}
        <div>
          <h3 className="font-semibold text-[#29453f]">Send a test email</h3>
          <p className="mt-1 text-sm text-[#77827c]">
            Send the current draft to the signed-in admin email without publishing it.
          </p>
        </div>
        <button className="btn-secondary" disabled={testPending || readOnly}>
          <Send size={16} /> {testPending ? "Sending test..." : "Send test to my admin email"}
        </button>
        {testState.message && (
          <p role={testState.success ? "status" : "alert"} className="text-sm">
            {testState.message}
          </p>
        )}
      </form>
    </div>
  );
}
