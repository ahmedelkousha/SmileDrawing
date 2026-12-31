import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

/** Triggers ISR revalidation for dynamic public routes after dashboard updates. */
export async function POST() {
  for (const locale of ["ar", "en"]) {
    revalidatePath(`/${locale}`, "layout");
    revalidatePath(`/${locale}`);
    revalidatePath(`/${locale}/doctors`);
    revalidatePath(`/${locale}/gallery`);
    revalidatePath(`/${locale}/blog`);
  }
  revalidatePath("/sitemap.xml");
  return NextResponse.json({ revalidated: true });
}
