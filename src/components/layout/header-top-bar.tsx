import {
  RiFacebookCircleLine,
  RiInstagramLine,
  RiSnapchatLine,
  RiTiktokLine,
  RiTimeLine,
  RiTwitterXLine,
} from "react-icons/ri";
import { cn } from "@/lib/utils";

const ICONS = {
  instagram: { Icon: RiInstagramLine, label: "Instagram" },
  snapchat: { Icon: RiSnapchatLine, label: "Snapchat" },
  tiktok: { Icon: RiTiktokLine, label: "TikTok" },
  facebook: { Icon: RiFacebookCircleLine, label: "Facebook" },
  x: { Icon: RiTwitterXLine, label: "X" },
};

export type SocialLinks = Partial<Record<keyof typeof ICONS, string>>;

type HeaderTopBarProps = {
  hours: string;
  socials: SocialLinks;
  collapsed: boolean;
};

/** Opening hours and social links; shown from md up and tucked away once the header turns solid. */
export function HeaderTopBar({ hours, socials, collapsed }: HeaderTopBarProps) {
  return (
    <div
      className={cn(
        "overflow-hidden border-b border-white/15 text-white/85 transition-all duration-300 md:block",
        collapsed ? "invisible max-h-0 border-b-0" : "visible max-h-10",
      )}
    >
      <div className="container-shell flex h-10 items-center justify-between gap-2 sm:text-xs text-[0.6rem]">
        <p className="flex items-center gap-2">
          <RiTimeLine className="size-4" aria-hidden />
          {hours}
        </p>

        <ul className="flex items-center gap-3.5">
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