"use client";

import { useRef, useState } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { Placeholder } from "@tiptap/extensions";
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  LoaderCircle,
  Minus,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  TextQuote,
  Underline,
  Undo2,
  Unlink,
  type LucideIcon,
} from "lucide-react";
import { button, cx, inputClass } from "./ui";

/** Links may go to a web address, a page on this site, an email or a phone number. */
function normaliseLink(raw: string) {
  const url = raw.trim();
  if (!url) return "";
  if (/^(https?:\/\/|mailto:|tel:|\/(?!\/))/i.test(url)) return url;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(url)) return `mailto:${url}`;
  if (/^[\w-]+(\.[\w-]+)+/.test(url)) return `https://${url}`;
  return "";
}

/** Toolbar state before the editor has reported anything. */
const IDLE = {
  bold: false,
  italic: false,
  underline: false,
  strike: false,
  h2: false,
  h3: false,
  bullet: false,
  ordered: false,
  quote: false,
  link: false,
  href: "",
  image: false,
  alt: "",
  canUndo: false,
  canRedo: false,
};

function Tool({
  icon: Icon,
  label,
  active = false,
  disabled = false,
  spin = false,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  disabled?: boolean;
  spin?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // Keeps the text selection while the button is pressed.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={cx(
        "grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-colors duration-150 disabled:opacity-35",
        active ? "bg-[#dff1e5] text-[#0b5f2b]" : "text-[#34405c] hover:bg-[#e9f0ec] active:bg-[#dfe9e3]",
      )}
    >
      <Icon size={18} strokeWidth={2} aria-hidden="true" className={spin ? "animate-spin" : undefined} />
    </button>
  );
}

/**
 * The article editor (TipTap). It produces HTML, which the server cleans before
 * saving. `uploadName` is the name new pictures are stored under in Media.
 */
export function RichEditor({
  initialHtml,
  onChange,
  uploadName,
}: {
  initialHtml: string;
  onChange: (html: string, words: number) => void;
  uploadName: () => string;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkValue, setLinkValue] = useState("");
  const [linkError, setLinkError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const editor = useEditor({
    // Rendered in the browser only; the server sends an empty box first.
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image.configure({ allowBase64: false }),
      Placeholder.configure({ placeholder: "Start writing your article here…" }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        class: "article-body tiptap min-h-[26rem] px-5 py-5 text-[1.0625rem] leading-[1.7] sm:px-8 sm:py-7",
        "aria-label": "Article text",
        role: "textbox",
        "aria-multiline": "true",
      },
    },
    onUpdate: ({ editor }) => {
      const text = editor.getText().trim();
      onChange(editor.isEmpty ? "" : editor.getHTML(), text ? text.split(/\s+/).length : 0);
    },
  });

  const selected = useEditorState({
    editor,
    selector: ({ editor }) =>
      editor
        ? {
            bold: editor.isActive("bold"),
            italic: editor.isActive("italic"),
            underline: editor.isActive("underline"),
            strike: editor.isActive("strike"),
            h2: editor.isActive("heading", { level: 2 }),
            h3: editor.isActive("heading", { level: 3 }),
            bullet: editor.isActive("bulletList"),
            ordered: editor.isActive("orderedList"),
            quote: editor.isActive("blockquote"),
            link: editor.isActive("link"),
            href: (editor.getAttributes("link").href as string | undefined) ?? "",
            image: editor.isActive("image"),
            alt: (editor.getAttributes("image").alt as string | undefined) ?? "",
            canUndo: editor.can().undo(),
            canRedo: editor.can().redo(),
          }
        : null,
  });

  // The toolbar state arrives with the editor's first change, so until then nothing is switched on.
  const state = selected ?? IDLE;

  if (!editor) {
    return <div className="min-h-[30rem] animate-pulse rounded-b-xl bg-[#f6f9f7]" aria-busy="true" aria-label="Loading the editor" />;
  }

  const openLink = () => {
    setLinkValue(state.href);
    setLinkError("");
    setLinkOpen(true);
  };

  const applyLink = () => {
    const href = normaliseLink(linkValue);
    if (!href) {
      setLinkError("Enter a web address such as https://example.com, or a page on this site such as /contact.");
      return;
    }
    if (editor.state.selection.empty && !state.link) {
      // Nothing is selected, so the address itself is put in as the linked text.
      const label = href.replace(/^(https?:\/\/|mailto:|tel:)/i, "");
      editor
        .chain()
        .focus()
        .insertContent([{ type: "text", text: label, marks: [{ type: "link", attrs: { href } }] }])
        .run();
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
    }
    setLinkOpen(false);
  };

  const removeLink = () => {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setLinkOpen(false);
  };

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setUploadError("");
    if (!file.type.startsWith("image/")) {
      setUploadError("Choose a picture: JPG, PNG, WebP or AVIF.");
      return;
    }
    setUploading(true);
    try {
      const name = uploadName();
      const body = new FormData();
      body.set("name", name);
      body.set("file", file);
      const res = await fetch("/admin/api/media", { method: "POST", body });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setUploadError(json?.error ?? "The picture did not upload. Try again.");
        return;
      }
      editor.chain().focus().setImage({ src: `/media/v${Date.now()}/${name}`, alt: "" }).run();
    } catch {
      setUploadError("The picture did not upload. Check your connection and try again.");
    } finally {
      setUploading(false);
    }
  };

  const divider = <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-[#d5e0d9]" />;
  const chain = () => editor.chain().focus();

  return (
    <div>
      <div
        role="toolbar"
        aria-label="Formatting"
        className="z-10 flex flex-wrap items-center gap-0.5 rounded-t-xl border-b border-[#e1e9e4] bg-white/95 px-3 py-2 backdrop-blur lg:sticky lg:top-16"
      >
        <Tool icon={Undo2} label="Undo" disabled={!state.canUndo} onClick={() => chain().undo().run()} />
        <Tool icon={Redo2} label="Redo" disabled={!state.canRedo} onClick={() => chain().redo().run()} />
        {divider}
        <Tool icon={Heading2} label="Heading" active={state.h2} onClick={() => chain().toggleHeading({ level: 2 }).run()} />
        <Tool icon={Heading3} label="Small heading" active={state.h3} onClick={() => chain().toggleHeading({ level: 3 }).run()} />
        {divider}
        <Tool icon={Bold} label="Bold" active={state.bold} onClick={() => chain().toggleBold().run()} />
        <Tool icon={Italic} label="Italic" active={state.italic} onClick={() => chain().toggleItalic().run()} />
        <Tool icon={Underline} label="Underline" active={state.underline} onClick={() => chain().toggleUnderline().run()} />
        <Tool icon={Strikethrough} label="Strikethrough" active={state.strike} onClick={() => chain().toggleStrike().run()} />
        {divider}
        <Tool icon={List} label="Bulleted list" active={state.bullet} onClick={() => chain().toggleBulletList().run()} />
        <Tool icon={ListOrdered} label="Numbered list" active={state.ordered} onClick={() => chain().toggleOrderedList().run()} />
        <Tool icon={TextQuote} label="Quote" active={state.quote} onClick={() => chain().toggleBlockquote().run()} />
        {divider}
        <Tool icon={LinkIcon} label={state.link ? "Edit link" : "Add link"} active={state.link || linkOpen} onClick={openLink} />
        <Tool
          icon={uploading ? LoaderCircle : ImagePlus}
          label="Add picture"
          disabled={uploading}
          spin={uploading}
          onClick={() => fileRef.current?.click()}
        />
        <Tool icon={Minus} label="Dividing line" onClick={() => chain().setHorizontalRule().run()} />
        {divider}
        <Tool icon={RemoveFormatting} label="Clear formatting" onClick={() => chain().unsetAllMarks().clearNodes().run()} />
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            void upload(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>

      {linkOpen && (
        <form
          className="flex flex-wrap items-start gap-2 border-b border-[#e1e9e4] bg-[#f7faf8] px-4 py-3"
          onSubmit={(e) => {
            e.preventDefault();
            applyLink();
          }}
        >
          <div className="min-w-[14rem] flex-1">
            <label htmlFor="link-url" className="sr-only">
              Link address
            </label>
            <input
              id="link-url"
              autoFocus
              value={linkValue}
              onChange={(e) => {
                setLinkValue(e.target.value);
                setLinkError("");
              }}
              onKeyDown={(e) => e.key === "Escape" && setLinkOpen(false)}
              placeholder="https://example.com or /contact"
              aria-invalid={!!linkError}
              aria-describedby={linkError ? "link-error" : undefined}
              className={inputClass}
            />
            {linkError && (
              <p id="link-error" role="alert" className="mt-1.5 text-[0.84rem] font-medium text-[#a31919]">
                {linkError}
              </p>
            )}
          </div>
          <button type="submit" className={button.primary}>
            {state.link ? "Update link" : "Add link"}
          </button>
          {state.link && (
            <button type="button" onClick={removeLink} className={button.secondary}>
              <Unlink size={16} aria-hidden="true" />
              Remove
            </button>
          )}
          <button type="button" onClick={() => setLinkOpen(false)} className={button.quiet}>
            Cancel
          </button>
        </form>
      )}

      {state.image && (
        <div className="flex flex-wrap items-center gap-3 border-b border-[#e1e9e4] bg-[#f7faf8] px-4 py-3">
          <label htmlFor="image-alt" className="text-[0.875rem] font-semibold">
            Describe this picture
          </label>
          <input
            id="image-alt"
            value={state.alt}
            onChange={(e) => editor.chain().updateAttributes("image", { alt: e.target.value }).run()}
            placeholder="For example: A shop owner using the new checkout screen"
            className={cx(inputClass, "min-w-[14rem] flex-1")}
          />
          <p className="basis-full text-[0.8125rem] text-slate">
            Read aloud to people who cannot see the picture, and used by Google. Leave empty for a purely decorative picture.
          </p>
        </div>
      )}

      {uploadError && (
        <p role="alert" className="border-b border-[#f1cfcf] bg-[#fdf3f3] px-4 py-2.5 text-[0.88rem] font-medium text-[#a31919]">
          {uploadError}
        </p>
      )}

      <EditorContent editor={editor} />
    </div>
  );
}

