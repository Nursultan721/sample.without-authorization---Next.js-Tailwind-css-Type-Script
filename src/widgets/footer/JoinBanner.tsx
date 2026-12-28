'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { joinHref } from '@/shared/constants/site';

export function JoinBanner() {
  const pathname = usePathname();
  const t = useTranslations('site.joinBanner');

  if (pathname === '/association' || pathname === '/contacts') return null;

  return (
    <section
      aria-labelledby="join-banner-title"
      className="relative isolate mb-8 border-b border-white/15 pt-2 pb-7 md:mb-10 md:pt-0 md:pb-10 lg:-mt-[256px] lg:mb-14 lg:flex lg:min-h-[400px] lg:flex-col lg:items-start lg:justify-end lg:border-0 lg:px-12 lg:pt-20 lg:pb-[22px]"
    >
      <svg aria-hidden="true" className="absolute size-0">
        <defs>
          <clipPath id="join-banner-shape" clipPathUnits="objectBoundingBox">
            <path d="M0 .225 Q0 .16 .021 .157 L.979 .003 Q1 0 1 .073 V.93 Q1 1 .979 1 H.021 Q0 1 0 .93 Z" />
          </clipPath>
        </defs>
      </svg>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-ink [clip-path:url(#join-banner-shape)] lg:block"
      >
        <div className="absolute inset-0 -scale-x-100 bg-[url('/hero.jpg')] bg-cover bg-[center_35%]" />
        <div className="absolute inset-0 bg-linear-to-r from-ink/95 via-ink/65 to-ink/5" />
      </div>
      <h2 id="join-banner-title" className="text-[22px] leading-7 whitespace-pre-line lg:text-5xl lg:leading-[56px]">
        {t('title')}
      </h2>
      <p className="mt-4 max-w-[200px] text-sm text-white/70 md:max-w-none lg:hidden">
        {t('timing')}
      </p>
      <p className="mt-3 hidden max-w-[420px] leading-6 lg:block">{t('description')}</p>
      <Link
        href={joinHref}
        className="mt-4 flex min-h-12 items-center justify-center gap-3.5 rounded-full bg-white px-2 py-2 font-semibold text-ink transition-colors hover:bg-white-hover active:bg-white-pressed md:mt-6 md:w-[280px] lg:mt-5 lg:w-fit lg:pr-6"
      >
        <span aria-hidden="true" className="size-8 shrink-0 rounded-full bg-orange" />
        {t('action')}
        <svg aria-hidden="true" className="lg:hidden" width="20" height="20" viewBox="0 0 20 20">
          <path d="M3 10H16M10 4L16 10L10 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </section>
  );
}
