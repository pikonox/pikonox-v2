import { bodyToHtml } from "@/lib/article";

/**
 * Shows a blog article. The text is written in the admin's editor and stored
 * as HTML; `bodyToHtml` strips it down to a short list of safe tags before it
 * is put on the page. The look of each element is set by `.article-body` in
 * globals.css, which the editor shares so writing looks like the live page.
 */
export function RichText({ body }: { body: string }) {
  return <div className="article-body" dangerouslySetInnerHTML={{ __html: bodyToHtml(body) }} />;
}
