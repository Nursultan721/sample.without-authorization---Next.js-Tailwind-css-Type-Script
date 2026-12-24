import Link from 'next/link';
import type { Participant } from './participants.data';

interface ParticipantsCardProps {
  participant: Participant;
  layout?: 'catalog' | 'related';
}

const STYLES = {
  catalog: {
    card: 'aspect-[5/4] w-full',
    media: 'h-[70%]',
    body: 'h-[30%] px-4',
    title: 'text-base',
    meta: 'text-xs',
  },
  related: {
    card: 'aspect-[5/6] w-[calc((100%_-_0.75rem)_/_2)] flex-none sm:aspect-[5/4] sm:w-[min(42vw,260px)] lg:w-auto',
    media: 'h-[58%] sm:h-[68%]',
    body: 'h-[42%] px-3 sm:h-[32%] sm:px-4',
    title: 'text-sm sm:text-base',
    meta: 'text-[10px] sm:text-xs',
  },
} as const;

export function ParticipantsCard({ participant, layout = 'catalog' }: ParticipantsCardProps) {
  const s = STYLES[layout];
  const href = participant.slug ? `/participants/${participant.slug}` : '/participants';
  const meta = [participant.industry, participant.district].filter(Boolean).join(' · ');

  return (
    <Link
      href={href}
      className={`flex flex-col overflow-hidden rounded-2xl bg-ink text-white transition-transform duration-200 hover:-translate-y-1 ${s.card}`}
    >
      <div className={`relative w-full shrink-0 overflow-hidden bg-ink-pressed ${s.media}`}>
        {participant.coverImage && (
          <img src={participant.coverImage} alt={participant.name} className="h-full w-full object-cover" />
        )}
      </div>

      <div className={`flex flex-col justify-center bg-ink py-2 ${s.body}`}>
        <h2 className={`font-display font-semibold leading-tight text-white ${s.title}`}>
          {participant.name}
        </h2>
        {meta && <p className={`mt-0.5 leading-tight text-white/75 ${s.meta}`}>{meta}</p>}
      </div>
    </Link>
  );
}