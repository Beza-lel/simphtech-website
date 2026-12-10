// Structured data for search engines and AI answer engines. "<" is escaped so
// no string in the data can close the script tag early.
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be inlined as raw JSON; the payload is our own static data with "<" escaped.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\u003c"),
      }}
      type="application/ld+json"
    />
  );
}
