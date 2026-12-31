"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { User } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
} from "firebase/firestore";
import { useLocale, useTranslations } from "next-intl";
import {
  RiAddLine,
  RiCheckLine,
  RiDatabase2Line,
  RiDeleteBinLine,
  RiEditLine,
  RiExternalLinkLine,
  RiLogoutBoxLine,
} from "react-icons/ri";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { normalizeDoctor, normalizeGalleryItem, normalizePost } from "@/lib/data";
import { getFirebaseAuth, getFirebaseDb, isFirebaseConfigured } from "@/lib/firebase/client";
import { seedDoctors, seedGallery, seedPosts } from "@/lib/seed";
import { cn } from "@/lib/utils";
import {
  doctorPayloadSchema,
  galleryPayloadSchema,
  postPayloadSchema,
  type ManagedCollection,
} from "@/schemas/admin";
import type { Doctor, GalleryItem, Locale, Post } from "@/types";

type ServiceOption = { slug: string; title: string };

const inputClass =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-sky focus:ring-2 focus:ring-sky/20";
const labelClass = "mb-1.5 block text-xs font-semibold text-foreground/80";

function ImagePreview({ url, alt }: { url: string; alt: string }) {
  if (!url.trim()) return null;
  return (
    <div className="mt-2 overflow-hidden rounded-xl w-fit border border-border/70 bg-muted/40 p-1.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={url} alt={alt} className="max-w-100 rounded-lg object-cover" />
    </div>
  );
}

export function AdminDashboard({ serviceOptions }: { serviceOptions: ServiceOption[] }) {
  const t = useTranslations("admin");
  const locale = useLocale() as Locale;

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<ManagedCollection>("doctors");
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [seeding, setSeeding] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  // Doctor form state
  const [docSlug, setDocSlug] = useState("");
  const [docNameAr, setDocNameAr] = useState("");
  const [docNameEn, setDocNameEn] = useState("");
  const [docSpecAr, setDocSpecAr] = useState("");
  const [docSpecEn, setDocSpecEn] = useState("");
  const [docEduAr, setDocEduAr] = useState("");
  const [docEduEn, setDocEduEn] = useState("");
  const [docBioAr, setDocBioAr] = useState("");
  const [docBioEn, setDocBioEn] = useState("");
  const [docCasesAr, setDocCasesAr] = useState("");
  const [docCasesEn, setDocCasesEn] = useState("");
  const [docPhotoUrl, setDocPhotoUrl] = useState("");
  const [docYears, setDocYears] = useState(5);
  const [docOrder, setDocOrder] = useState(1);
  const [docActive, setDocActive] = useState(true);

  // Post form state
  const [postSlug, setPostSlug] = useState("");
  const [postTitleAr, setPostTitleAr] = useState("");
  const [postTitleEn, setPostTitleEn] = useState("");
  const [postCatAr, setPostCatAr] = useState("");
  const [postCatEn, setPostCatEn] = useState("");
  const [postExcerptAr, setPostExcerptAr] = useState("");
  const [postExcerptEn, setPostExcerptEn] = useState("");
  const [postContentAr, setPostContentAr] = useState("");
  const [postContentEn, setPostContentEn] = useState("");
  const [postCoverUrl, setPostCoverUrl] = useState("");
  const [postDate, setPostDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [postReadTime, setPostReadTime] = useState(4);
  const [postPublished, setPostPublished] = useState(true);

  // Gallery form state
  const [galServiceSlug, setGalServiceSlug] = useState(serviceOptions[0]?.slug ?? "smile-design");
  const [galCaptionAr, setGalCaptionAr] = useState("");
  const [galCaptionEn, setGalCaptionEn] = useState("");
  const [galBeforeUrl, setGalBeforeUrl] = useState("");
  const [galAfterUrl, setGalAfterUrl] = useState("");
  const [galOrder, setGalOrder] = useState(1);
  const [galActive, setGalActive] = useState(true);

  const configured = isFirebaseConfigured();

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    (async () => {
      const auth = await getFirebaseAuth();
      if (!auth) {
        if (active) setAuthReady(true);
        return;
      }
      const { onAuthStateChanged } = await import("firebase/auth");
      unsubscribe = onAuthStateChanged(auth, (nextUser) => {
        if (!active) return;
        setUser(nextUser);
        setAuthReady(true);
      });
    })();

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const fetchCollectionItems = useCallback(async (target: ManagedCollection) => {
    const db = await getFirebaseDb();
    if (!db) throw new Error(t("authMissing"));
    const snapshot = await getDocs(collection(db, target));
    return snapshot.docs
      .map((docSnap) => {
        const raw = { ...docSnap.data(), id: docSnap.id };
        if (target === "doctors") return normalizeDoctor(raw);
        if (target === "gallery") return normalizeGalleryItem(raw);
        return normalizePost(raw);
      })
      .filter((item): item is Doctor | GalleryItem | Post => Boolean(item));
  }, [t]);

  const loadCollection = useCallback(
    async (target: ManagedCollection) => {
      if (!user) return;
      setLoading(true);
      setErrorMessage("");
      try {
        const items = await fetchCollectionItems(target);
        if (target === "doctors") setDoctors(items as Doctor[]);
        else if (target === "posts") setPosts(items as Post[]);
        else setGallery(items as GalleryItem[]);
      } catch (err) {
        setErrorMessage(err instanceof Error ? err.message : "Failed to load");
      } finally {
        setLoading(false);
      }
    },
    [fetchCollectionItems, user],
  );

  useEffect(() => {
    if (!user) return;
    let active = true;

    (async () => {
      try {
        const items = await fetchCollectionItems(tab);
        if (!active) return;
        if (tab === "doctors") setDoctors(items as Doctor[]);
        else if (tab === "posts") setPosts(items as Post[]);
        else setGallery(items as GalleryItem[]);
      } catch (err) {
        if (active) setErrorMessage(err instanceof Error ? err.message : "Failed to load");
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [user, tab, fetchCollectionItems]);

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    setAuthError("");
    setSigningIn(true);
    try {
      const auth = await getFirebaseAuth();
      if (!auth) throw new Error(t("authMissing"));
      const { signInWithEmailAndPassword } = await import("firebase/auth");
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch {
      setAuthError(t("authFailed"));
    } finally {
      setSigningIn(false);
    }
  }

  async function handleSignOut() {
    const auth = await getFirebaseAuth();
    if (!auth) return;
    const { signOut } = await import("firebase/auth");
    await signOut(auth);
  }

  async function handleSeed() {
    setSeeding(true);
    setErrorMessage("");
    setStatusMessage("");
    try {
      const db = await getFirebaseDb();
      if (!db) throw new Error(t("authMissing"));

      const targets = [
        { name: "doctors", items: seedDoctors },
        { name: "gallery", items: seedGallery },
        { name: "posts", items: seedPosts },
      ] as const;

      for (const target of targets) {
        const existing = await getDocs(collection(db, target.name));
        const existingIds = new Set(existing.docs.map((d) => d.id));
        const batch = writeBatch(db);
        let added = 0;
        for (const item of target.items) {
          if (existingIds.has(item.id)) continue;
          batch.set(doc(db, target.name, item.id), item);
          added += 1;
        }
        if (added > 0) await batch.commit();
      }

      await fetch("/api/revalidate", { method: "POST" }).catch(() => null);
      setStatusMessage(t("seedDone"));
      await loadCollection(tab);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Seed failed");
    } finally {
      setSeeding(false);
    }
  }

  function openNewForm() {
    setEditingId(null);
    setErrorMessage("");
    setStatusMessage("");
    if (tab === "doctors") {
      setDocSlug("");
      setDocNameAr("");
      setDocNameEn("");
      setDocSpecAr("");
      setDocSpecEn("");
      setDocEduAr("");
      setDocEduEn("");
      setDocBioAr("");
      setDocBioEn("");
      setDocCasesAr("");
      setDocCasesEn("");
      setDocPhotoUrl("");
      setDocYears(5);
      setDocOrder(doctors.length + 1);
      setDocActive(true);
    } else if (tab === "posts") {
      setPostSlug("");
      setPostTitleAr("");
      setPostTitleEn("");
      setPostCatAr("");
      setPostCatEn("");
      setPostExcerptAr("");
      setPostExcerptEn("");
      setPostContentAr("");
      setPostContentEn("");
      setPostCoverUrl("");
      setPostDate(new Date().toISOString().slice(0, 10));
      setPostReadTime(4);
      setPostPublished(true);
    } else {
      setGalServiceSlug(serviceOptions[0]?.slug ?? "smile-design");
      setGalCaptionAr("");
      setGalCaptionEn("");
      setGalBeforeUrl("");
      setGalAfterUrl("");
      setGalOrder(gallery.length + 1);
      setGalActive(true);
    }
    setFormOpen(true);
  }

  function openEditDoctor(item: Doctor) {
    setEditingId(item.id);
    setDocSlug(item.slug);
    setDocNameAr(item.name.ar);
    setDocNameEn(item.name.en);
    setDocSpecAr(item.specialty.ar);
    setDocSpecEn(item.specialty.en);
    setDocEduAr(item.education.ar);
    setDocEduEn(item.education.en);
    setDocBioAr(item.bio.ar);
    setDocBioEn(item.bio.en);
    setDocCasesAr((item.cases?.ar ?? []).join("\n"));
    setDocCasesEn((item.cases?.en ?? []).join("\n"));
    setDocPhotoUrl(item.photoUrl);
    setDocYears(item.yearsExperience);
    setDocOrder(item.order);
    setDocActive(item.active);
    setFormOpen(true);
  }

  function openEditPost(item: Post) {
    setEditingId(item.id);
    setPostSlug(item.slug);
    setPostTitleAr(item.title.ar);
    setPostTitleEn(item.title.en);
    setPostCatAr(item.category.ar);
    setPostCatEn(item.category.en);
    setPostExcerptAr(item.excerpt.ar);
    setPostExcerptEn(item.excerpt.en);
    setPostContentAr(item.content.ar);
    setPostContentEn(item.content.en);
    setPostCoverUrl(item.coverImageUrl);
    setPostDate(item.publishedAt);
    setPostReadTime(item.readingTimeMinutes);
    setPostPublished(item.published);
    setFormOpen(true);
  }

  function openEditGallery(item: GalleryItem) {
    setEditingId(item.id);
    setGalServiceSlug(item.serviceSlug);
    setGalCaptionAr(item.caption.ar);
    setGalCaptionEn(item.caption.en);
    setGalBeforeUrl(item.beforeImageUrl);
    setGalAfterUrl(item.afterImageUrl);
    setGalOrder(item.order);
    setGalActive(item.active);
    setFormOpen(true);
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setErrorMessage("");
    setStatusMessage("");

    let payload: Record<string, unknown>;
    if (tab === "doctors") {
      const casesAr = docCasesAr.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      const casesEn = docCasesEn.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      payload = {
        slug: docSlug.trim(),
        name: { ar: docNameAr.trim(), en: docNameEn.trim() },
        specialty: { ar: docSpecAr.trim(), en: docSpecEn.trim() },
        education: { ar: docEduAr.trim(), en: docEduEn.trim() },
        bio: { ar: docBioAr.trim(), en: docBioEn.trim() },
        ...(casesAr.length && casesEn.length ? { cases: { ar: casesAr, en: casesEn } } : {}),
        photoUrl: docPhotoUrl.trim(),
        yearsExperience: Number(docYears),
        order: Number(docOrder),
        active: docActive,
      };
    } else if (tab === "posts") {
      payload = {
        slug: postSlug.trim(),
        title: { ar: postTitleAr.trim(), en: postTitleEn.trim() },
        category: { ar: postCatAr.trim(), en: postCatEn.trim() },
        excerpt: { ar: postExcerptAr.trim(), en: postExcerptEn.trim() },
        content: { ar: postContentAr.trim(), en: postContentEn.trim() },
        coverImageUrl: postCoverUrl.trim(),
        publishedAt: postDate,
        readingTimeMinutes: Number(postReadTime),
        published: postPublished,
      };
    } else {
      payload = {
        serviceSlug: galServiceSlug,
        caption: { ar: galCaptionAr.trim(), en: galCaptionEn.trim() },
        beforeImageUrl: galBeforeUrl.trim(),
        afterImageUrl: galAfterUrl.trim(),
        order: Number(galOrder),
        active: galActive,
      };
    }

    try {
      const db = await getFirebaseDb();
      if (!db) throw new Error(t("authMissing"));

      const schema =
        tab === "doctors"
          ? doctorPayloadSchema
          : tab === "gallery"
            ? galleryPayloadSchema
            : postPayloadSchema;
      const parsed = schema.safeParse(payload);
      if (!parsed.success) {
        throw new Error(parsed.error.issues[0]?.message || "Validation failed");
      }

      const data = parsed.data;
      const docId =
        editingId ??
        ("slug" in data && typeof data.slug === "string"
          ? data.slug
          : doc(collection(db, tab)).id);

      const docRef = doc(db, tab, docId);
      if (!editingId) {
        const existing = await getDoc(docRef);
        if (existing.exists()) {
          throw new Error("An item with this slug already exists");
        }
      }

      await setDoc(docRef, { ...data, id: docId });
      await fetch("/api/revalidate", { method: "POST" }).catch(() => null);
      setFormOpen(false);
      await loadCollection(tab);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm(t("confirmDelete"))) return;
    setErrorMessage("");
    try {
      const db = await getFirebaseDb();
      if (!db) throw new Error(t("authMissing"));
      await deleteDoc(doc(db, tab, id));
      await fetch("/api/revalidate", { method: "POST" }).catch(() => null);
      await loadCollection(tab);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Delete failed");
    }
  }

  if (!authReady) {
    return <div className="container-shell py-24 text-center text-sm text-muted-foreground">...</div>;
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-background py-16">
        <div className="container-shell max-w-md">
          <div className="card-surface p-7 sm:p-9">
            <h1 className="font-heading text-2xl text-foreground">{t("loginTitle")}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{t("loginSubtitle")}</p>

            {!configured ? (
              <p className="mt-4 rounded-xl bg-destructive/10 p-3 text-xs text-destructive">{t("authMissing")}</p>
            ) : null}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className={labelClass}>{t("email")}</label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>{t("password")}</label>
                <input
                  type="password"
                  required
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>
              {authError ? <p className="text-xs font-medium text-destructive">{authError}</p> : null}
              <button
                type="submit"
                disabled={signingIn || !configured}
                className={cn(buttonVariants({ size: "lg" }), "w-full")}
              >
                {signingIn ? t("signingIn") : t("signIn")}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link href="/" className="text-xs font-semibold text-sky-strong hover:underline">
                {t("backToSite")}
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const currentItemsCount =
    tab === "doctors" ? doctors.length : tab === "posts" ? posts.length : gallery.length;

  return (
    <main className="min-h-screen bg-background py-10">
      <div className="container-shell space-y-6">
        <header className="flex flex-col gap-4 rounded-3xl border border-border/70 bg-card p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl text-foreground sm:text-3xl">{t("title")}</h1>
            <p className="mt-1 text-sm text-muted-foreground">{t("subtitle")}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground" dir="ltr">
              {user.email}
            </span>
            <Link href="/" className={buttonVariants({ variant: "outline", size: "sm" })}>
              <RiExternalLinkLine className="size-4" aria-hidden />
              {t("backToSite")}
            </Link>
            <button type="button" onClick={handleSignOut} className={buttonVariants({ variant: "outline", size: "sm" })}>
              <RiLogoutBoxLine className="size-4" aria-hidden />
              {t("signOut")}
            </button>
          </div>
        </header>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(["doctors", "posts", "gallery"] as ManagedCollection[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setTab(key);
                  setFormOpen(false);
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  tab === key
                    ? "bg-primary text-white shadow-soft"
                    : "border border-border bg-card text-foreground/80 hover:border-sky/40",
                )}
              >
                {t(`tabs.${key}`)}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSeed}
              disabled={seeding}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <RiDatabase2Line className="size-4" aria-hidden />
              {seeding ? t("seeding") : t("seedButton")}
            </button>
            <button type="button" onClick={openNewForm} className={buttonVariants({ size: "sm" })}>
              <RiAddLine className="size-4" aria-hidden />
              {t("addNew")}
            </button>
          </div>
        </div>

        {statusMessage ? (
          <div className="flex items-center gap-2 rounded-2xl border border-sky/30 bg-sky-pale/40 px-4 py-3 text-sm text-navy">
            <RiCheckLine className="size-4 shrink-0" aria-hidden />
            <span>{statusMessage}</span>
          </div>
        ) : null}

        {errorMessage ? (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {errorMessage}
          </div>
        ) : null}

        {formOpen ? (
          <form onSubmit={handleSave} className="card-surface space-y-5 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border/70 pb-4">
              <h2 className="font-heading text-xl text-foreground">
                {editingId ? t("edit") : t("addNew")} — {t(`tabs.${tab}`)}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                {t("cancel")}
              </button>
            </div>

            {tab === "doctors" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>{t("fields.slug")}</label>
                  <input required dir="ltr" disabled={Boolean(editingId)} value={docSlug} onChange={(e) => setDocSlug(e.target.value)} className={inputClass} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>{t("fields.yearsExperience")}</label>
                    <input type="number" min={0} required value={docYears} onChange={(e) => setDocYears(Number(e.target.value))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>{t("fields.order")}</label>
                    <input type="number" min={0} required value={docOrder} onChange={(e) => setDocOrder(Number(e.target.value))} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>{t("fields.nameAr")}</label>
                  <input required value={docNameAr} onChange={(e) => setDocNameAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.nameEn")}</label>
                  <input required dir="ltr" value={docNameEn} onChange={(e) => setDocNameEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.specialtyAr")}</label>
                  <input required value={docSpecAr} onChange={(e) => setDocSpecAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.specialtyEn")}</label>
                  <input required dir="ltr" value={docSpecEn} onChange={(e) => setDocSpecEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.educationAr")}</label>
                  <input required value={docEduAr} onChange={(e) => setDocEduAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.educationEn")}</label>
                  <input required dir="ltr" value={docEduEn} onChange={(e) => setDocEduEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.bioAr")}</label>
                  <textarea rows={3} required value={docBioAr} onChange={(e) => setDocBioAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.bioEn")}</label>
                  <textarea rows={3} required dir="ltr" value={docBioEn} onChange={(e) => setDocBioEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.casesAr")}</label>
                  <textarea rows={4} value={docCasesAr} onChange={(e) => setDocCasesAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.casesEn")}</label>
                  <textarea rows={4} dir="ltr" value={docCasesEn} onChange={(e) => setDocCasesEn(e.target.value)} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>{t("fields.photoUrl")}</label>
                  <input required dir="ltr" value={docPhotoUrl} onChange={(e) => setDocPhotoUrl(e.target.value)} className={inputClass} />
                  <p className="mt-1 text-xs text-muted-foreground">{t("imageUrlHint")}</p>
                  <ImagePreview url={docPhotoUrl} alt={t("preview")} />
                </div>
                <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
                  <input type="checkbox" checked={docActive} onChange={(e) => setDocActive(e.target.checked)} />
                  {t("fields.active")}
                </label>
              </div>
            ) : tab === "posts" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>{t("fields.slug")}</label>
                  <input required dir="ltr" disabled={Boolean(editingId)} value={postSlug} onChange={(e) => setPostSlug(e.target.value)} className={inputClass} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>{t("fields.publishedAt")}</label>
                    <input type="date" required value={postDate} onChange={(e) => setPostDate(e.target.value)} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>{t("fields.readingTimeMinutes")}</label>
                    <input type="number" min={1} required value={postReadTime} onChange={(e) => setPostReadTime(Number(e.target.value))} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>{t("fields.titleAr")}</label>
                  <input required value={postTitleAr} onChange={(e) => setPostTitleAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.titleEn")}</label>
                  <input required dir="ltr" value={postTitleEn} onChange={(e) => setPostTitleEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.categoryAr")}</label>
                  <input required value={postCatAr} onChange={(e) => setPostCatAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.categoryEn")}</label>
                  <input required dir="ltr" value={postCatEn} onChange={(e) => setPostCatEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.excerptAr")}</label>
                  <textarea rows={2} required value={postExcerptAr} onChange={(e) => setPostExcerptAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.excerptEn")}</label>
                  <textarea rows={2} required dir="ltr" value={postExcerptEn} onChange={(e) => setPostExcerptEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.contentAr")}</label>
                  <textarea rows={6} required value={postContentAr} onChange={(e) => setPostContentAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.contentEn")}</label>
                  <textarea rows={6} required dir="ltr" value={postContentEn} onChange={(e) => setPostContentEn(e.target.value)} className={inputClass} />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelClass}>{t("fields.coverImageUrl")}</label>
                  <input required dir="ltr" value={postCoverUrl} onChange={(e) => setPostCoverUrl(e.target.value)} className={inputClass} />
                  <p className="mt-1 text-xs text-muted-foreground">{t("imageUrlHint")}</p>
                  <ImagePreview url={postCoverUrl} alt={t("preview")} />
                </div>
                <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
                  <input type="checkbox" checked={postPublished} onChange={(e) => setPostPublished(e.target.checked)} />
                  {t("fields.published")}
                </label>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>{t("fields.serviceSlug")}</label>
                  <select value={galServiceSlug} onChange={(e) => setGalServiceSlug(e.target.value)} className={inputClass}>
                    {serviceOptions.map((opt) => (
                      <option key={opt.slug} value={opt.slug}>
                        {opt.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>{t("fields.order")}</label>
                  <input type="number" min={0} required value={galOrder} onChange={(e) => setGalOrder(Number(e.target.value))} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.captionAr")}</label>
                  <input required value={galCaptionAr} onChange={(e) => setGalCaptionAr(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.captionEn")}</label>
                  <input required dir="ltr" value={galCaptionEn} onChange={(e) => setGalCaptionEn(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.beforeImageUrl")}</label>
                  <input required dir="ltr" value={galBeforeUrl} onChange={(e) => setGalBeforeUrl(e.target.value)} className={inputClass} />
                  <ImagePreview url={galBeforeUrl} alt={t("preview")} />
                </div>
                <div>
                  <label className={labelClass}>{t("fields.afterImageUrl")}</label>
                  <input required dir="ltr" value={galAfterUrl} onChange={(e) => setGalAfterUrl(e.target.value)} className={inputClass} />
                  <ImagePreview url={galAfterUrl} alt={t("preview")} />
                </div>
                <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
                  <input type="checkbox" checked={galActive} onChange={(e) => setGalActive(e.target.checked)} />
                  {t("fields.active")}
                </label>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-2">
              <button type="submit" disabled={saving} className={buttonVariants({ size: "md" })}>
                {saving ? t("saving") : t("save")}
              </button>
              <button type="button" onClick={() => setFormOpen(false)} className={buttonVariants({ variant: "outline", size: "md" })}>
                {t("cancel")}
              </button>
            </div>
          </form>
        ) : null}

        {loading ? (
          <div className="card-surface p-8 text-center text-sm text-muted-foreground">...</div>
        ) : currentItemsCount === 0 ? (
          <div className="card-surface p-8 text-center text-sm text-muted-foreground">{t("empty")}</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tab === "doctors"
              ? doctors.map((item) => (
                  <article key={item.id} className="card-surface flex flex-col justify-between gap-4 p-5">
                    <div className="flex items-start gap-3.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.photoUrl} alt={item.name[locale]} className="size-16 shrink-0 rounded-2xl object-cover object-top" />
                      <div className="min-w-0 flex-1">
                        <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold", item.active ? "bg-pastel-mint text-navy" : "bg-muted text-muted-foreground")}>
                          {item.active ? t("active") : t("inactive")}
                        </span>
                        <h3 className="font-heading mt-1 truncate text-base text-foreground">{item.name[locale]}</h3>
                        <p className="truncate text-xs text-muted-foreground">{item.specialty[locale]}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => openEditDoctor(item)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}>
                        <RiEditLine className="size-4" aria-hidden />
                        {t("edit")}
                      </button>
                      <button type="button" onClick={() => handleDelete(item.id)} className={buttonVariants({ variant: "outline", size: "sm" })}>
                        <RiDeleteBinLine className="size-4 text-destructive" aria-hidden />
                      </button>
                    </div>
                  </article>
                ))
              : tab === "posts"
                ? posts.map((item) => (
                    <article key={item.id} className="card-surface flex flex-col justify-between gap-4 p-5">
                      <div className="space-y-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.coverImageUrl} alt={item.title[locale]} className="h-32 w-full rounded-2xl object-cover" />
                        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                          <span className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold", item.published ? "bg-pastel-mint text-navy" : "bg-muted text-muted-foreground")}>
                            {item.published ? t("published") : t("draft")}
                          </span>
                          <span dir="ltr">{item.publishedAt}</span>
                        </div>
                        <h3 className="font-heading line-clamp-2 text-base text-foreground">{item.title[locale]}</h3>
                      </div>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => openEditPost(item)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}>
                          <RiEditLine className="size-4" aria-hidden />
                          {t("edit")}
                        </button>
                        <button type="button" onClick={() => handleDelete(item.id)} className={buttonVariants({ variant: "outline", size: "sm" })}>
                          <RiDeleteBinLine className="size-4 text-destructive" aria-hidden />
                        </button>
                      </div>
                    </article>
                  ))
                : gallery.map((item) => (
                    <article key={item.id} className="card-surface flex flex-col justify-between gap-4 p-5">
                      <div className="space-y-2.5">
                        <div className="grid grid-cols-2 gap-2">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={item.beforeImageUrl} alt="" className="h-24 w-full rounded-xl object-cover" />
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={item.afterImageUrl} alt="" className="h-24 w-full rounded-xl object-cover" />
                        </div>
                        <span className={cn("inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold", item.active ? "bg-pastel-mint text-navy" : "bg-muted text-muted-foreground")}>
                          {item.active ? t("active") : t("inactive")}
                        </span>
                        <h3 className="line-clamp-2 text-sm font-semibold text-foreground">{item.caption[locale]}</h3>
                      </div>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => openEditGallery(item)} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "flex-1")}>
                          <RiEditLine className="size-4" aria-hidden />
                          {t("edit")}
                        </button>
                        <button type="button" onClick={() => handleDelete(item.id)} className={buttonVariants({ variant: "outline", size: "sm" })}>
                          <RiDeleteBinLine className="size-4 text-destructive" aria-hidden />
                        </button>
                      </div>
                    </article>
                  ))}
          </div>
        )}
      </div>
    </main>
  );
}
