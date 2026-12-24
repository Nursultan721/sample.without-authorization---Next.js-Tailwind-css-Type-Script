interface ContactCardProps {
  phone?: string;
  email?: string;
  website?: string;
  address?: string;
  whatsappUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  reportUrl?: string;
}

export function ContactCard({
  phone,
  email,
  website,
  address,
  whatsappUrl,
  instagramUrl,
  facebookUrl,
  reportUrl = '/contacts',
}: ContactCardProps) {
  const socials = [
    { label: 'WhatsApp', href: whatsappUrl, icon: '/watsapp.svg' },
    { label: 'Instagram', href: instagramUrl, icon: '/instagram.svg' },
    { label: 'Facebook', href: facebookUrl, icon: '/facebook.svg' },
  ].filter((item) => Boolean(item.href || item.icon));

  const telHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined;
  const websiteHref = website
    ? website.startsWith('http')
      ? website
      : `https://${website}`
    : undefined;

  return (
    <aside className="self-start rounded-2xl bg-ink p-4 text-white sm:p-6 lg:sticky lg:top-6">
      <h2 className="text-lg font-semibold">Связаться с компанией</h2>

      {telHref && (
        <a
          href={telHref}
          className="mt-4 flex min-h-11 w-full items-center gap-3 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:bg-white/90"
        >
          <span aria-hidden="true" className="h-7 w-7 shrink-0 rounded-full bg-orange" />
          <span className="min-w-0 flex-1 truncate text-center">{phone}</span>
          <span aria-hidden="true" className="shrink-0 text-lg">→</span>
        </a>
      )}

      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
        >
          <span>Написать в WhatsApp</span>
          <span aria-hidden="true">→</span>
        </a>
      )}

      {(email || websiteHref || address) && (
        <div className="mt-5 space-y-3 border-t border-white/15 pt-4 text-sm">
          {email && (
            <div>
              <p className="text-white/60">E-mail</p>
              <a href={`mailto:${email}`} className="break-all hover:underline">
                {email}
              </a>
            </div>
          )}

          {websiteHref && website && (
            <div>
              <p className="text-white/60">Сайт</p>
              <a
                href={websiteHref}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all hover:underline"
              >
                {website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}

          {address && (
            <div>
              <p className="text-white/60">Адрес</p>
              <p>{address}</p>
            </div>
          )}
        </div>
      )}

      {socials.length > 0 && (
        <div className="mt-5 flex gap-2">
          {socials.map((item) => (
            <div
              key={item.label}
              aria-label={item.label}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10"
            >
              <img src={item.icon} alt={item.label} className="h-5 w-5" />
            </div>
          ))}
        </div>
      )}

      <p className="mt-4 text-xs text-white/60">
        Нашли ошибку в данных?{' '}
        <a href={reportUrl} className="underline hover:text-white">
          Сообщите ассоциации
        </a>
      </p>
    </aside>
  );
}