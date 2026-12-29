"use client";

import { useLocale } from "next-intl";
import {
  RiFacebookCircleLine,
  RiInstagramLine,
  RiMapPinLine,
  RiSnapchatLine,
  RiTiktokLine,
  RiTimeLine,
  RiTwitterXLine,
} from "react-icons/ri";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { cn } from "@/lib/utils";
import type { Locale, SocialLinks } from "@/types";

const ICONS: Record<keyof Omit<SocialLinks, "youtube">, { Icon: typeof RiInstagramLine; label: string }> = {
  tiktok: { Icon: RiTiktokLine, label: "TikTok" },
  instagram: { Icon: RiInstagramLine, label: "Instagram" },
  facebook: { Icon: RiFacebookCircleLine, label: "Facebook" },
  snapchat: { Icon: RiSnapchatLine, label: "Snapchat" },
  x: { Icon: RiTwitterXLine, label: "X" },
};

/** Opening hours, location and social links; tucked away once the header turns solid. */
export function HeaderTopBar({ collapsed }: { collapsed: boolean }) {
  const locale = useLocale() as Locale;
  const { settings } = useSiteSettings();
  const hours = settings.workingHours[locale];
  const address = settings.address[locale];
  const { mapLink, socials } = settings;
  return (
    <div
      className={cn(
        "overflow-hidden border-b border-white/15 text-white/85 transition-all duration-300 md:block",
        collapsed ? "border-b-0" : "visible max-h-10",
      )}
    >
      <div className={cn("container-shell flex h-10 items-center justify-between gap-2 text-[0.6rem] sm:text-xs", collapsed?'text-accent-foreground':'')}>
        <div className="flex min-w-0 items-center gap-3 sm:gap-5">
          <p className="flex items-center gap-1.5">
            <RiTimeLine className="size-4 shrink-0" aria-hidden />
            {hours}
          </p>

          <a
            href={mapLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={address}
            className="flex min-w-0 items-center gap-1.5 rounded-sm transition-colors hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
          >
            <RiMapPinLine className="size-4 shrink-0" aria-hidden />
            <span className="hidden truncate md:inline">{address}</span>
          </a>
        </div>

        <ul className="flex shrink-0 items-center gap-3.5">
          {(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((key) => {
            const href = socials[key];
            if (!href) return null;
            const { Icon, label } = ICONS[key];
            return (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid w-fit place-items-center rounded-full transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
                >
                  <Icon className="size-4 sm:size-4.5" aria-hidden />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}