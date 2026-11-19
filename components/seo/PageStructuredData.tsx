import type { PublicPath } from "@/lib/seo";
import { pageStructuredData } from "@/lib/structured-data";
import StructuredData from "./StructuredData";

export default function PageStructuredData({ path }: { path: PublicPath }) {
  return <StructuredData data={pageStructuredData(path)} />;
}
