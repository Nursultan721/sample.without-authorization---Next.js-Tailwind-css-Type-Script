import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { email, phone, phoneHref, sections } from '@/shared/constants/site';
import { Brand } from '@/shared/ui/Brand';
import { WhatsAppLink } from '@/shared/ui/WhatsAppLink';
import { JoinBanner } from './JoinBanner';

export function Footer() {
  const t = useTranslations('site');

  return (
    <footer className="mx-auto mt-auto w-full max-w-[1440px] p-2 md:p-3 lg:p-4">
      <div className="rounded-3xl bg-ink px-5 pt-7 pb-5 text-white has-[section]:mt-14 md:pt-10 md:pb-[30px] lg:rounded-[32px] lg:px-10 lg:pt-14 lg:pb-[46px] lg:has-[section]:mt-[280px]">
        <JoinBanner />
        <div className="grid gap-y-8 leading-[22px] md:grid-cols-[1fr_160px_224px] md:grid-rows-[auto_1fr] md:gap-y-6 lg:grid-cols-[1fr_17%_25%] xl:grid-cols-[1fr_224px_320px]">
          <Brand light className="w-[180px] lg:mt-2 lg:w-[200px]" />

          <nav aria-label={t('navigation')} className="md:row-span-2">
            <p className="mb-2 text-sm text-white/65 md:mb-3 lg:text-white">{t('navigation')}</p>
            <div className="grid grid-cols-2 gap-y-2.5 md:grid-cols-1 md:gap-y-2">
              {sections.map(section => (
                <Link key={section} href={`/${section}`} className="w-fit hover:text-orange">
                  {t(section)}
                </Link>
              ))}
            </div>
          </nav>

          <address className="flex flex-col items-start gap-2 not-italic md:row-span-2">
            <p className="text-sm text-white/65 md:mb-1 lg:text-white">{t('contacts')}</p>
            <span>{t('address')}</span>
            <a className="hover:text-orange" href={phoneHref}>{phone}</a>
            <a className="hover:text-orange" href={`mailto:${email}`}>{email}</a>
          </address>

          <div>
            <p className="mb-2 text-sm text-white/65 md:hidden">{t('socials')}</p>
            <div className="flex gap-3">
              {['Instagram', 'Facebook'].map(name => (
                <span key={name} className="grid size-11 place-items-center rounded-full bg-white/8">
                  <Image src={`/${name.toLowerCase()}.svg`} alt={name} width={24} height={24} />
                </span>
              ))}
              <WhatsAppLink />
            </div>
          </div>
        </div>

        <Image
          src="/batken.svg"
          width={1208}
          height={236}
          alt=""
          className="mx-auto mt-8 mb-9 h-auto w-[94%] md:mt-[76px] md:w-[94.5%] lg:mt-[86px] lg:mb-[55px] lg:w-[91%]"
        />

        <div className="flex flex-col gap-3.5 border-t border-white/15 pt-3.5 text-sm leading-[22px] text-white/70 md:flex-row md:items-center md:justify-between lg:border-white/70 lg:pt-5 lg:text-white">
          <div className="flex flex-col md:flex-row md:gap-6 lg:gap-3">
            <span>© 2026 {t('name')}</span>
            <span className="hidden lg:inline" aria-hidden="true">·</span>
            <span>{t('privacy')}</span>
          </div>
          <div className="flex items-center justify-center gap-2 border-t border-white/15 pt-3.5 text-xs font-medium whitespace-nowrap md:border-0 md:pt-0 lg:text-[11px]">
            MADE BY GEEKS
            <Image src="/geeks.svg" width={16} height={24} alt="" className="opacity-70 lg:opacity-100" />
          </div>
        </div>
      </div>
    </footer>
  );
}
