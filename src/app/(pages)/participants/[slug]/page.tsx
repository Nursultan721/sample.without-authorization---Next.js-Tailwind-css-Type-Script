import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactCard } from '@/widgets/ParticipantsSection/ContactCard';
import { ParticipantGallery } from '@/widgets/ParticipantsSection/ParticipantGallery';
import { ParticipantsCard } from '@/widgets/ParticipantsSection/ParticipantsCard';
import { participants } from '@/widgets/ParticipantsSection/participants.data';

interface ParticipantPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ParticipantPage({ params }: ParticipantPageProps) {
  const { slug } = await params;
  const participant = participants.find((item) => item.slug === slug);

  if (!participant) {
    notFound();
  }

  const similarParticipants = participants
    .filter((item) => item.slug !== participant.slug && item.industry === participant.industry)
    .slice(0, 4);
  const galleryImages = Array.from(
    new Set(
      [
        participant.mainPhoto,
        ...(participant.galleryImages ?? []),
        participant.previewPhoto,
        ...participants.map((item) => item.coverImage),
      ].filter((image): image is string => Boolean(image)),
    ),
  ).slice(0, 8);

  return (
    <section className="container py-8">
      <nav className="text-sm text-ink-muted">
        <Link href="/" className="hover:text-ink">
          Главная
        </Link>
        <span> / </span>
        <Link href="/participants" className="hover:text-ink">
          Участники
        </Link>
        <span> / {participant.name}</span>
      </nav>

      {participant.coverImage && (
        <div className="mt-4 h-44 w-full overflow-hidden rounded-2xl sm:h-64">
          <img
            src={participant.coverImage}
            alt={participant.name}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:grid-rows-[auto_auto] lg:gap-x-8 lg:gap-y-6">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold text-ink sm:text-4xl">{participant.name}</h1>
          <p className="mt-2 text-base text-ink-muted sm:text-lg">
            {participant.industry} · {participant.district}
          </p>
          <span className="mt-3 inline-flex rounded-full border border-orange px-3 py-1 text-sm text-orange">
            Участник ББА с 2022 года
          </span>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactCard
            phone={participant.phone}
            email={participant.email}
            website={participant.website}
            address={participant.address}
            whatsappUrl={participant.whatsappUrl}
            instagramUrl={participant.instagramUrl}
            facebookUrl={participant.facebookUrl}
          />
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          {participant.description && (
            <section>
              <h2 className="text-xl font-semibold text-ink">О компании</h2>
              <p className="mt-3 max-w-3xl whitespace-pre-line leading-7 text-ink-muted">
                {participant.description}
              </p>
              {participant.tags && participant.tags.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {participant.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-surface-light px-3 py-1 text-sm text-ink">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          <ParticipantGallery name={participant.name} images={galleryImages} />
        </div>
      </div>

      {similarParticipants.length > 0 && (
        <section className="mt-8 rounded-2xl bg-surface-light px-4 py-8 sm:px-8 sm:py-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-semibold text-ink">Похожие компании</h2>
            <Link
              href="/participants"
              className="hidden min-h-10 items-center justify-center gap-2 rounded-full border border-ink/30 bg-white px-4 text-sm font-medium text-ink transition hover:bg-white-hover lg:inline-flex"
            >
              Все участники <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 sm:gap-4 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
            {similarParticipants.map((item) => (
              <ParticipantsCard key={item.slug} participant={item} layout="related" />
            ))}
          </div>
          <Link
            href="/participants"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-ink/30 bg-white px-4 text-sm font-medium text-ink transition hover:bg-white-hover sm:w-auto sm:min-w-60 lg:hidden"
          >
            Все участники <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
    </section>
  );
}

