'use client';

import { useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';

const languages = [
  { code: 'ky', label: 'Кыргызча' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
] as const;

function saveLocale(code: string) {
  document.cookie = `locale=${code}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function LanguagePicker({ inline = false }: { inline?: boolean }) {
  const locale = useLocale();
  const t = useTranslations('site');
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function select(code: string) {
    if (!inline) close();
    if (locale === code) return;
    saveLocale(code);
    router.refresh();
  }

  if (inline) {
    return (
      <div role="group" aria-label={t('language')} className="flex w-fit gap-1 rounded-full bg-white/8 p-1">
        {languages.map(({ code, label }) => (
          <button
            key={code}
            aria-pressed={locale === code}
            aria-label={label}
            lang={code}
            onClick={() => select(code)}
            className="h-9 w-14 cursor-pointer rounded-full text-[15px] font-semibold uppercase hover:bg-white/15 aria-pressed:bg-white aria-pressed:text-ink"
          >
            {code}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') close();
      }}
    >
      <button
        ref={trigger}
        onClick={() => setOpen(!open)}
        aria-label={`${t('language')}, ${locale.toUpperCase()}`}
        aria-expanded={open}
        aria-controls="languages"
        className="flex size-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#f5f6fb] text-sm font-semibold uppercase hover:bg-surface-light aria-expanded:bg-white lg:w-14 lg:bg-white lg:text-[15px] lg:font-medium"
      >
        {locale}
        <svg className="hidden lg:block" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
          <path d={open ? 'M2 8L6 4L10 8' : 'M2 4L6 8L10 4'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <>
          <div aria-hidden="true" className="fixed inset-x-0 top-[68px] bottom-0 bg-ink/35 sm:top-[72px]" onPointerDown={close} />
          <div
            id="languages"
            role="group"
            aria-label={t('language')}
            className="absolute top-[50px] -right-12 grid w-[244px] gap-1 rounded-[20px] bg-white p-2 shadow-xl sm:-right-[52px] lg:right-0"
          >
            {languages.map(({ code, label }) => (
              <button
                key={code}
                lang={code}
                aria-pressed={locale === code}
                onClick={() => select(code)}
                className="group flex h-[52px] cursor-pointer items-center gap-3 rounded-[14px] px-3.5 hover:bg-white-hover aria-pressed:bg-surface-light aria-pressed:font-semibold"
              >
                <span className="grid h-7 w-9 place-items-center rounded-lg bg-surface-light text-[13px] font-semibold uppercase group-aria-pressed:bg-ink group-aria-pressed:text-white">
                  {code}
                </span>
                {label}
                {locale === code && (
                  <svg className="ml-auto" aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
                    <path d="M2 9L6 13L16 4" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
