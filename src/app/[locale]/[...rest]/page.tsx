import { notFound } from "next/navigation";

/** Any unmatched path under a locale renders the localized not-found screen. */
export default function CatchAllPage() {
  notFound();
}
