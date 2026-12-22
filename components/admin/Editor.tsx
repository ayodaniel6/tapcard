"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Markdown } from "@/components/Markdown";
import { deleteEntry, saveEntry, type FormState } from "@/app/admin/actions";
import type { Entry, Kind, Spec } from "@/lib/entries";

const TEMPLATES: Record<Kind, string> = {
  project: `## The problem
What did the system need to do? Where was it, and why did it matter?

## The system
Main components, ratings and how they connect. Add a diagram or a photo of the panel.

## What I did
Step by step: wiring, settings, programming.

## Testing
How you proved it worked: sequences, readings, results.

## What I learned
What surprised you, and what you'd do differently next time.
`,
  log: `## What happened
Describe the situation or the fault.

## What I checked
The steps you took, in order, and what each one told you.

## The fix

## Takeaway
`,
};

const field =
  "w-full border border-line bg-panel px-3 py-2.5 text-sm outline-none transition-colors focus:border-ink";
const label = "mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted";

async function shrink(file: File): Promise<Blob> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file;
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b ?? file), "image/jpeg", 0.85));
}

async function upload(file: File): Promise<string> {
  const blob = await shrink(file);
  const body = new FormData();
  const name = blob === file ? file.name : file.name.replace(/\.[^.]+$/, "") + ".jpg";
  body.append("file", new File([blob], name, { type: blob.type || file.type }));
  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error ?? "Upload failed");
  return json.url as string;
}

export function Editor({ entry, notice }: { entry?: Entry; notice?: string }) {
  const [dirty, setDirty] = useState(false);
  const [state, action, pending] = useActionState(
    async (prev: FormState, formData: FormData) => {
      const result = await saveEntry(prev, formData);
      if (result?.saved) setDirty(false);
      return result;
    },
    notice ? { saved: notice } : undefined
  );
  const [kind, setKind] = useState<Kind>(entry?.kind ?? "project");
  const [title, setTitle] = useState(entry?.title ?? "");
  const [slug, setSlug] = useState(entry?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(entry));
  const [body, setBody] = useState(entry?.body ?? TEMPLATES.project);
  const [specs, setSpecs] = useState<Spec[]>(entry?.specs?.length ? entry.specs : [{ label: "", value: "" }]);
  const [cover, setCover] = useState(entry?.cover_url ?? "");
  const [summary, setSummary] = useState(entry?.summary ?? "");
  const [date, setDate] = useState(entry?.published_at?.slice(0, 10) ?? "");
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [busy, setBusy] = useState<string | null>(null);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function autoSlug(t: string) {
    return t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
  }

  function switchKind(k: Kind) {
    setKind(k);
    if (!body.trim() || body === TEMPLATES[kind]) setBody(TEMPLATES[k]);
  }

  /** Wrap the selection, or insert at the cursor, in the body textarea. */
  function insert(before: string, after = "", placeholder = "") {
    const el = bodyRef.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const selected = body.slice(s, e) || placeholder;
    const next = body.slice(0, s) + before + selected + after + body.slice(e);
    setBody(next);
    setDirty(true);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(s + before.length, s + before.length + selected.length);
    });
  }

  async function onBodyImage(file: File | undefined) {
    if (!file) return;
    setBusy("Uploading image…");
    try {
      const url = await upload(file);
      const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      insert(`\n![${alt}](${url})\n`);
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setBusy(null);
    }
  }

  async function onCover(file: File | undefined) {
    if (!file) return;
    setBusy("Uploading cover…");
    try {
      setCover(await upload(file));
      setDirty(true);
    } catch (err) {
      alert((err as Error).message);
    } finally {
      setBusy(null);
    }
  }

  const live = entry?.published;
  const path = `${kind === "project" ? "/work" : "/log"}/${slug || autoSlug(title)}`;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
      <form id="entry-form" action={action} onChange={() => setDirty(true)} className="min-w-0 space-y-7">
        <input type="hidden" name="id" value={entry?.id ?? ""} />
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="specs" value={JSON.stringify(specs)} />
        <input type="hidden" name="cover_url" value={cover} />
        <input type="hidden" name="body" value={body} />

        <div className="inline-flex border border-line font-mono text-[11px] uppercase tracking-[0.12em]">
          {(["project", "log"] as Kind[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => switchKind(k)}
              className={`px-4 py-2 transition-colors ${kind === k ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
            >
              {k === "project" ? "Project" : "Field log"}
            </button>
          ))}
        </div>

        <input
          name="title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (!slugTouched) setSlug(autoSlug(e.target.value));
          }}
          placeholder={kind === "project" ? "Project title" : "What's this entry about?"}
          className="w-full border-b border-line bg-transparent pb-3 text-3xl font-light tracking-tight outline-none placeholder:text-faint focus:border-ink sm:text-4xl"
          required
        />

        <div>
          <label className={label} htmlFor="summary">
            Summary · shown on cards and in link previews
          </label>
          <textarea
            id="summary"
            name="summary"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={2}
            maxLength={280}
            className={`${field} resize-y`}
            placeholder="One or two sentences."
          />
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border border-b-0 border-line bg-panel px-2 py-1.5">
            <div className="flex flex-wrap gap-1 font-mono text-[11px]">
              <Tool onClick={() => insert("\n## ", "", "Heading")}>H2</Tool>
              <Tool onClick={() => insert("\n### ", "", "Subheading")}>H3</Tool>
              <Tool onClick={() => insert("**", "**", "bold")}>
                <b>B</b>
              </Tool>
              <Tool onClick={() => insert("*", "*", "italic")}>
                <i>I</i>
              </Tool>
              <Tool onClick={() => insert("\n- ", "", "item")}>• List</Tool>
              <Tool onClick={() => insert("\n1. ", "", "step")}>1. Steps</Tool>
              <Tool onClick={() => insert("[", "](https://)", "link text")}>Link</Tool>
              <Tool onClick={() => insert("\n> ", "", "note")}>Quote</Tool>
              <Tool onClick={() => insert("\n| Parameter | Value |\n| --- | --- |\n| ", " |  |\n", "P0.01")}>
                Table
              </Tool>
              <Tool onClick={() => imageInput.current?.click()}>＋ Image</Tool>
              <input
                ref={imageInput}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  onBodyImage(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </div>
            <div className="flex font-mono text-[10px] uppercase tracking-[0.12em]">
              {(["write", "preview"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`px-3 py-1.5 ${tab === t ? "text-signal" : "text-muted hover:text-ink"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          {tab === "write" ? (
            <textarea
              ref={bodyRef}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              onPaste={(e) => {
                const img = Array.from(e.clipboardData.files).find((f) => f.type.startsWith("image/"));
                if (img) {
                  e.preventDefault();
                  onBodyImage(img);
                }
              }}
              rows={24}
              className="block w-full resize-y border border-line bg-panel px-4 py-4 font-mono text-[13px] leading-relaxed outline-none focus:border-ink"
            />
          ) : (
            <div className="min-h-[30rem] border border-line bg-paper px-6 py-6">
              {body.trim() ? <Markdown>{body}</Markdown> : <p className="text-faint">Nothing to preview yet.</p>}
            </div>
          )}
          <p className="mt-2 text-xs text-faint">
            Use the buttons, or write <code>## Heading</code>, <code>**bold**</code>, <code>- list</code>. You can paste an image straight into the text.
          </p>
        </div>

        <div>
          <p className={label}>{kind === "project" ? "Nameplate data · key specs shown on the card" : "At a glance · optional"}</p>
          <div className="space-y-2">
            {specs.map((s, i) => (
              <div key={i} className="grid grid-cols-[9rem_1fr_auto] gap-2">
                <input
                  value={s.label}
                  onChange={(e) => setSpecs(specs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
                  placeholder="Rating"
                  className={`${field} font-mono text-xs uppercase`}
                />
                <input
                  value={s.value}
                  onChange={(e) => setSpecs(specs.map((x, j) => (j === i ? { ...x, value: e.target.value } : x)))}
                  placeholder="5.5 kW, 415 V"
                  className={field}
                />
                <button
                  type="button"
                  onClick={() => {
                    setSpecs(specs.filter((_, j) => j !== i));
                    setDirty(true);
                  }}
                  className="px-3 text-faint hover:text-signal"
                  aria-label="Remove row"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setSpecs([...specs, { label: "", value: "" }])}
            className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-signal"
          >
            ＋ Add row
          </button>
        </div>
      </form>

      {/* ── Sidebar ── */}
      <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
        <div className="space-y-2">
          <button
            type="submit"
            form="entry-form"
            name="intent"
            value="publish"
            disabled={pending || !!busy}
            className="w-full bg-ink py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-signal disabled:opacity-50"
          >
            {pending ? "Saving…" : live ? "Update live entry" : "Publish"}
          </button>
          <button
            type="submit"
            form="entry-form"
            name="intent"
            value="draft"
            disabled={pending || !!busy}
            className="w-full border border-line py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-50"
          >
            {live ? "Unpublish (back to draft)" : "Save draft"}
          </button>
          <p className="min-h-5 text-sm" role="status">
            {busy && <span className="text-muted">{busy}</span>}
            {!busy && state?.error && <span className="text-signal">{state.error}</span>}
            {!busy && !state?.error && state?.saved && !dirty && <span className="text-run">{state.saved}</span>}
            {!busy && dirty && !pending && <span className="text-faint">Unsaved changes</span>}
          </p>
          {live && (
            <a href={path} target="_blank" className="block font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-signal">
              View live ↗
            </a>
          )}
        </div>

        <div>
          <label className={label} htmlFor="slug">
            Web address
          </label>
          <div className="flex items-center border border-line bg-panel text-sm focus-within:border-ink">
            <span className="pl-3 text-faint">{kind === "project" ? "/work/" : "/log/"}</span>
            <input
              id="slug"
              form="entry-form"
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
                setDirty(true);
              }}
              className="w-full bg-transparent py-2.5 pr-3 outline-none"
            />
          </div>
        </div>

        <div>
          <label className={label} htmlFor="published_at">
            Date
          </label>
          <input
            id="published_at"
            form="entry-form"
            name="published_at"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              setDirty(true);
            }}
            className={field}
          />
          <p className="mt-1 text-xs text-faint">Leave empty for today.</p>
        </div>

        <div>
          <p className={label}>Cover image</p>
          {cover ? (
            <div className="space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover} alt="" className="aspect-[16/9] w-full border border-line object-cover" />
              <button
                type="button"
                onClick={() => {
                  setCover("");
                  setDirty(true);
                }}
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-signal"
              >
                Remove
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => coverInput.current?.click()}
              className="grid aspect-[16/9] w-full place-items-center border border-dashed border-line font-mono text-[11px] uppercase tracking-[0.12em] text-faint hover:border-ink hover:text-ink"
            >
              ＋ Upload photo
            </button>
          )}
          <input
            ref={coverInput}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              onCover(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>

        {entry && (
          <form
            action={deleteEntry}
            onSubmit={(e) => {
              if (!confirm(`Delete "${entry.title}" for good?`)) e.preventDefault();
            }}
            className="border-t border-line pt-5"
          >
            <input type="hidden" name="id" value={entry.id} />
            <button className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint hover:text-signal">
              Delete entry
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}

function Tool({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="px-2 py-1 text-muted transition-colors hover:bg-paper hover:text-ink">
      {children}
    </button>
  );
}
