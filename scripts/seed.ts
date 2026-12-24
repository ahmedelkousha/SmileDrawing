/**
 * Bilingual Firestore seed for Smile Drawing.
 *
 * Usage:
 *   npm run seed            (or: npx tsx scripts/seed.ts)
 *
 * Reads FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL and
 * FIREBASE_ADMIN_PRIVATE_KEY from the environment (falling back to .env.local).
 *
 * WARNING: this is a full replace. Every document in the managed public
 * collections is deleted and rewritten from `src/lib/seed`, and `settings/site`
 * is overwritten, so stale or corrupted documents never mix with the seed data.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import {
  seedDoctors,
  seedFaqs,
  seedGallery,
  seedPosts,
  seedServices,
  seedSettings,
  seedTestimonials,
} from "../src/lib/seed";

/** Minimal .env.local loader (no dotenv dependency) — existing process.env values win. */
function loadEnvFile(fileName = ".env.local") {
  const filePath = resolve(process.cwd(), fileName);
  if (!existsSync(filePath)) return;
  for (const rawLine of readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    let value = line.slice(separator + 1).trim();
    const quote = value[0];
    if (quote === '"' || quote === "'") {
      // Quoted value: ignore anything after the closing quote (e.g. a trailing comma).
      const closing = value.lastIndexOf(quote);
      if (closing > 0) value = value.slice(1, closing);
    } else {
      value = value.replace(/[,;]\s*$/, "");
    }
    if (key in process.env) continue;
    process.env[key] = value.replace(/\\n/g, "\n");
  }
}

function initAdmin(): App {
  if (getApps().length) return getApps()[0];
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Missing Firebase Admin credentials. Set FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL and FIREBASE_ADMIN_PRIVATE_KEY (in .env.local or the shell).",
    );
  }
  return initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) });
}

/** Remove every document currently in a collection (batched, well under the 500-write limit). */
async function clearCollection(db: Firestore, name: string) {
  const snapshot = await db.collection(name).get();
  let batch = db.batch();
  let pending = 0;
  let removed = 0;
  for (const doc of snapshot.docs) {
    batch.delete(doc.ref);
    pending += 1;
    removed += 1;
    if (pending >= 400) {
      await batch.commit();
      batch = db.batch();
      pending = 0;
    }
  }
  if (pending > 0) await batch.commit();
  return removed;
}

async function replaceCollection(db: Firestore, name: string, items: { id: string }[], timestamp: string) {
  const removed = await clearCollection(db, name);
  let batch = db.batch();
  let pending = 0;
  for (const item of items) {
    batch.set(db.collection(name).doc(item.id), { ...item, createdAt: timestamp, updatedAt: timestamp });
    pending += 1;
    if (pending >= 400) {
      await batch.commit();
      batch = db.batch();
      pending = 0;
    }
  }
  if (pending > 0) await batch.commit();
  return { name, removed, written: items.length };
}

async function main() {
  loadEnvFile();
  const app = initAdmin();
  const db = getFirestore(app);
  const now = new Date().toISOString();

  await db.doc("settings/site").set({ ...seedSettings, createdAt: now, updatedAt: now });
  console.log("✓ settings/site replaced");

  const results = [];
  results.push(await replaceCollection(db, "services", seedServices, now));
  results.push(await replaceCollection(db, "doctors", seedDoctors, now));
  results.push(await replaceCollection(db, "gallery", seedGallery, now));
  results.push(await replaceCollection(db, "testimonials", seedTestimonials, now));
  results.push(await replaceCollection(db, "posts", seedPosts, now));
  results.push(await replaceCollection(db, "faqs", seedFaqs, now));

  for (const result of results) {
    console.log(`✓ ${result.name}: ${result.removed} removed, ${result.written} written`);
  }
  console.log("Seed complete.");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  });
