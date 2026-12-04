export interface SourceExcerpt {
  title: string;
  section: string;
  excerpt: string;
}

export function SourceCitation({ title, section, excerpt }: SourceExcerpt) {
  return (
    <figure className="beacon-citation">
      <figcaption><strong>{title}</strong><span>{section}</span></figcaption>
      <blockquote>{excerpt}</blockquote>
    </figure>
  );
}
