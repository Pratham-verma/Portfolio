"use client";

/*
 * Inline script that runs before paint (theme, no flash). It runs from the server HTML.
 * If React ever renders it again in the browser, it becomes a data block (text/plain):
 * it has already run, and React then has no executable <script> to warn about.
 */
export default function ThemeScript({ code }: { code: string }) {
  return (
    <script
      suppressHydrationWarning
      type={typeof window === "undefined" ? undefined : "text/plain"}
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
