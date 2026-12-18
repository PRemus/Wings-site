import type { ComponentPropsWithoutRef } from "react";

// Account-entry links reload the document so locale and auth context are fresh.
export default function DocumentLink(props: ComponentPropsWithoutRef<"a">) {
  return <a {...props} />;
}
