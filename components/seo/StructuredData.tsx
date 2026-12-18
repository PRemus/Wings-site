import { serializeJsonLd } from "@/lib/seo";
import { localizeSchema } from "@/lib/i18n/server";

export default async function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd((await localizeSchema(data)) as object),
      }}
    />
  );
}
