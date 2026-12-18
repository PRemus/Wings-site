"use client";
import Link from "next/link";

export default function CoachApplicationLink({ slug, packageKey, label, className, source }: {
  slug:string; packageKey?:string; label:string; className?:string; source?:string;
}) {
  const params = new URLSearchParams();
  if (source === "web_marketplace") params.set("from","marketplace");
  if (packageKey) params.set("package",packageKey);
  const path = "/coaching/apply/" + slug;
  return <Link prefetch={false} data-coach-apply href={path + (params.size ? "?" + params : "")} className={className}>{label}</Link>;
}
