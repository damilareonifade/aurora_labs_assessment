/** Settings for a script in public/site. "<" is escaped so the data cannot close the tag. */
export default function JsonConfig({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script id="ah-config" type="application/json" dangerouslySetInnerHTML={{ __html: json }} />;
}
