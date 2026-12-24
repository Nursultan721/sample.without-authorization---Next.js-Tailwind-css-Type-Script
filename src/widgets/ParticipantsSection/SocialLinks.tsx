export type SocialItem = {
  label: string;
  href?: string;
  icon: string;
};

type SocialLinksProps = {
  items: SocialItem[];
};

export const SocialLinks = ({ items }: SocialLinksProps) => {
  const visibleItems = items.filter(
    (item): item is SocialItem & { href: string } => Boolean(item.href),
  );

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <div className="mt-5 flex items-center gap-2.5 border-t border-white/15 pt-4">
      {visibleItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-orange hover:bg-orange"
        >
          <img src={item.icon} alt="" aria-hidden="true" className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
};