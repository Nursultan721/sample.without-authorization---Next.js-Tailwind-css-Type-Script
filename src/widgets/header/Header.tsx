'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useRef } from 'react';
import { joinHref, phone, phoneHref, sections } from '@/shared/constants/site';
import { Brand } from '@/shared/ui/Brand';
import { WhatsAppLink } from '@/shared/ui/WhatsAppLink';
import { LanguagePicker } from './LanguagePicker';

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const t = useTranslations('site');
  const mobile = Boolean(onNavigate);

  return (
    <nav
      aria-label={t('navigation')}
      className={mobile
        ? 'flex flex-col gap-4 font-display text-[32px] leading-10 sm:gap-5 sm:text-5xl sm:leading-[52px]'
        : 'hidden items-center justify-center gap-5 text-[15px] font-medium lg:flex xl:gap-7'}
    >
      {sections.map(section => (
        <Link
          key={section}
          href={`/${section}`}
          aria-current={pathname === `/${section}` ? 'page' : undefined}
          onClick={onNavigate}
          className={mobile
            ? 'w-fit hover:text-orange aria-[current]:text-orange'
            : 'relative flex h-10 items-center whitespace-nowrap after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:scale-x-0 after:rounded-full after:bg-orange after:transition-transform hover:after:scale-x-100 aria-[current]:font-semibold aria-[current]:after:scale-x-100'}
        >
          {t(section)}
        </Link>
      ))}
    </nav>
  );
}

function MobileMenu() {
  const t = useTranslations('site');
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, []);

  return (
    <div className="lg:hidden">
      <button
        className="grid size-10 cursor-pointer place-items-center rounded-full bg-ink text-white hover:bg-ink-hover"
        aria-label={t('open')}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 4H17M3 10H17M3 16H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        aria-label={t('navigation')}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overscroll-contain bg-ink text-white backdrop:bg-ink"
      >
        <div className="flex min-h-full flex-col px-6 pb-[max(32px,10.5dvh)] sm:px-8">
          <div className="-mx-2 flex h-[68px] items-center justify-between sm:mx-0 sm:h-[72px]">
            <Brand light onClick={close} />
            <button
              className="grid size-10 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20"
              onClick={close}
              aria-label={t('close')}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4L20 20M20 4L4 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="mt-11 mb-10 sm:mt-14">
            <Navigation onNavigate={close} />
          </div>
          <LanguagePicker inline />
          <div className="mt-auto pt-10">
            <Link
              href={joinHref}
              onClick={close}
              className="flex min-h-12 items-center justify-center gap-3.5 rounded-full bg-orange px-2 py-2 text-center font-semibold text-ink hover:bg-orange-hover active:bg-orange-pressed sm:w-[340px]"
            >
              <span className="size-8 shrink-0 rounded-full bg-blue" />
              {t('joinLong')}
            </Link>
            <div className="mt-6 flex items-center gap-4 font-semibold">
              <a href={phoneHref}>{phone}</a>
              <WhatsAppLink />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export function Header() {
  const t = useTranslations('site');
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="mx-auto grid h-[68px] max-w-[1440px] grid-cols-[1fr_auto] items-center px-4 sm:h-[72px] sm:px-8 lg:grid-cols-[1fr_auto_1fr] xl:px-14">
        <Brand className="lg:w-[158px]" />
        <Navigation />
        <div key={pathname} className="flex items-center justify-end gap-2 sm:gap-3 lg:gap-5">
          <LanguagePicker />
          <Link
            href={joinHref}
            className="hidden h-10 min-w-[104px] items-center justify-center rounded-full bg-orange px-5 text-sm font-semibold transition-colors hover:bg-orange-hover active:bg-orange-pressed sm:order-first sm:mr-1 sm:flex lg:order-none lg:mr-0"
          >
            {t('join')}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
