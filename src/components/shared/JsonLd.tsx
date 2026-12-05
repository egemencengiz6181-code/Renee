/** schema.org JSON-LD çıktısı. `<` kaçışlanır; metin içeriğinden script kapanamaz. */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
