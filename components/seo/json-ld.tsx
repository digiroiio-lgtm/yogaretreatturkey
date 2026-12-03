type JsonLdProps = { data: Record<string, unknown> | Record<string, unknown>[] };

const LINE_SEPARATORS = new RegExp("[\\u2028\\u2029]", "g");

/** Renders JSON-LD, escaping characters that could break out of the script tag. */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(LINE_SEPARATORS, (c) => (c === "\u2028" ? "\\u2028" : "\\u2029"));
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
