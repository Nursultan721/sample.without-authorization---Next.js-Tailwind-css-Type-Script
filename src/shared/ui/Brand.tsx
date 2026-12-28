import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { cn } from '@/shared/api/utils';

type BrandProps = {
  light?: boolean;
  className?: string;
  onClick?: () => void;
};

export function Brand({ light, className, onClick }: BrandProps) {
  const t = useTranslations('site');

  return (
    <Link
      href="/"
      aria-label={t('name')}
      onClick={onClick}
      className={cn('block w-[136px] shrink-0', className)}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 158 40"
        className={light ? 'fill-white text-white' : 'fill-blue text-[#142f58]'}
      >
        <use href="/bba.svg#logo" />
      </svg>
    </Link>
  );
}
