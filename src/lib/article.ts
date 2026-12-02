// Blog article text. Articles are written in the admin's editor and stored as
// HTML. Everything that reaches a page goes through `cleanHtml`, which keeps a
// short list of safe tags and drops the rest, so a stored article can never
// carry scripts or styling into the site.
//
// Articles written before the editor existed are plain text with a few simple
// rules ("## Heading", "- item", "**bold**"). `bodyToHtml` converts those on
// the fly, and they are saved as HTML the next time they are edited.
//
// Server only: the cleaner is not meant to be bundled into the browser.
import sanitizeHtml from "sanitize-html";

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Bold, italic and links in a line of the older plain-text format. */
function legacyInline(text: string) {
  const pattern = /\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let out = "";
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    out += escapeHtml(text.slice(last, m.index));
    if (m[1] !== undefined) out += `<strong>${escapeHtml(m[1])}</strong>`;
    else if (m[2] !== undefined) out += `<em>${escapeHtml(m[2])}</em>`;
    else if (/^(https?:\/\/|\/(?!\/)|mailto:)/i.test(m[4])) out += `<a href="${escapeHtml(m[4])}">${escapeHtml(m[3])}</a>`;
    else out += escapeHtml(m[0]);
    last = m.index + m[0].length;
  }
  return out + escapeHtml(text.slice(last));
}

/** Converts the older plain-text article format to HTML. */
export function legacyToHtml(body: string) {
  const html: string[] = [];
  for (const chunk of body.replace(/\r\n/g, "\n").split(/\n\s*\n/)) {
    const lines = chunk.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) continue;
    const list = (tag: "ul" | "ol", strip: RegExp) =>
      `<${tag}>${lines.map((l) => `<li><p>${legacyInline(l.replace(strip, ""))}</p></li>`).join("")}</${tag}>`;
    if (lines.every((l) => /^[-*]\s+/.test(l))) html.push(list("ul", /^[-*]\s+/));
    else if (lines.every((l) => /^\d+[.)]\s+/.test(l))) html.push(list("ol", /^\d+[.)]\s+/));
    else if (lines[0].startsWith("### ")) html.push(`<h3>${legacyInline(lines.join(" ").slice(4))}</h3>`);
    else if (lines[0].startsWith("## ")) html.push(`<h2>${legacyInline(lines.join(" ").slice(3))}</h2>`);
    else if (lines.every((l) => l.startsWith(">"))) {
      html.push(`<blockquote><p>${legacyInline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "))}</p></blockquote>`);
    } else html.push(`<p>${legacyInline(lines.join(" "))}</p>`);
  }
  return html.join("");
}

/** True when the stored text is already HTML from the editor. */
export function isHtml(body: string) {
  return /^\s*<(p|h[1-6]|ul|ol|blockquote|pre|hr|img)\b/i.test(body);
}

/** Keeps only the tags and attributes an article may use. */
export function cleanHtml(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "h2", "h3", "h4", "ul", "ol", "li", "blockquote", "strong", "em", "u", "s",
      "code", "pre", "a", "br", "hr", "img",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height", "loading", "decoding"],
      ol: ["start"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      // The page already has its one main heading.
      h1: "h2",
      b: "strong",
      i: "em",
      a: (tagName, attribs) => {
        const external = /^https?:/i.test(attribs.href ?? "");
        const out: Record<string, string> = { href: attribs.href ?? "" };
        if (external) {
          out.target = "_blank";
          out.rel = "noopener noreferrer";
        }
        return { tagName, attribs: out };
      },
      img: (tagName, attribs) => ({
        tagName,
        attribs: { ...attribs, alt: attribs.alt ?? "", loading: "lazy", decoding: "async" },
      }),
    },
  }).trim();
}

/** The HTML to show for a stored article, whichever format it was saved in. */
export function bodyToHtml(body: string) {
  if (!body.trim()) return "";
  return cleanHtml(isHtml(body) ? body : legacyToHtml(body));
}

/** The article as plain words, for counting and for checking that it is not empty. */
export function bodyText(body: string) {
  return sanitizeHtml(bodyToHtml(body).replace(/<\/(p|h[2-4]|li|blockquote|pre)>/g, " "), {
    allowedTags: [],
    allowedAttributes: {},
  })
    .replace(/\s+/g, " ")
    .trim();
}

/** True when the article has neither words nor pictures. */
export function isEmptyBody(body: string) {
  return bodyText(body) === "" && !/<img\b/i.test(bodyToHtml(body));
}
