/** Primary navigation shared by the header and mobile menu. Keys map to `nav.*` messages. */
export const mainNav = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/doctors", key: "doctors" },
  { href: "/gallery", key: "gallery" },
  { href: "/blog", key: "blog" },
  { href: "/faq", key: "faq" },
  { href: "/contact", key: "contact" },
] as const;

export type NavItem = (typeof mainNav)[number];
