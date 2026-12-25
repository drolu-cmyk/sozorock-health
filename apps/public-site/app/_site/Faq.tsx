/** Turns [words](address) into links, so page text and search-engine answers come from one place. */
function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return <a key={index} href={link[2]} rel={link[2].startsWith("http") ? "noopener noreferrer" : undefined}>{link[1]}</a>;
  });
}

export function Faq({ heading, items }: { heading: string; items: { q: string; a: string }[] }) {
  return (
    <section className="faq">
      <h2>{heading}</h2>
      <div>
        {items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></summary>
            <p>{withLinks(item.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
