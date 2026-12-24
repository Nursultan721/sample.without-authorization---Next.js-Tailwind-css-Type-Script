import Link from 'next/link';
import { ParticipantsCatalog } from '@/widgets/ParticipantsSection/ParticipantsCatalog';
import { participants } from '@/widgets/ParticipantsSection/participants.data';

export default function ParticipantsPage() {
  return (
    <section className="container py-8">
      <nav className="text-sm text-ink-muted">
        <Link href="/" className="hover:text-ink">
          Главная
        </Link>
        <span> / Участники</span>
      </nav>

      <h1 className="mt-3 text-3xl font-bold tracking-tight">Каталог участников</h1>
      <p className="mt-2 text-sm text-neutral-500">
        Найдите компанию Баткенской бизнес-ассоциации по названию, отрасли или району
      </p>

      <div className="mt-8">
        <ParticipantsCatalog items={participants} />
      </div>
    </section>
  );
}