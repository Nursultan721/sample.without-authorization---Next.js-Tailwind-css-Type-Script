import Image from 'next/image';
import Link from 'next/link';

type InfoPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  cards: { title: string; text: string; number?: string }[];
  image?: 'meeting' | 'nature';
  sectionTitle?: string;
  sectionText?: string;
};

export function InfoPage({
  eyebrow,
  title,
  intro,
  cards,
  image = 'nature',
  sectionTitle = 'Вместе открываем новые возможности',
  sectionText = 'Ассоциация создаёт пространство для диалога, обмена опытом и совместных инициатив. Расскажите нам о своей задаче — обсудим, чем можем быть полезны.',
}: InfoPageProps) {
  const imageSrc = image === 'meeting' ? '/meeting.jpg' : '/hero.jpg';
  const imageAlt = image === 'meeting' ? 'Деловая встреча представителей бизнеса' : 'Пейзаж Баткенской области';

  return (
    <main className="inner-page">
      <section className="inner-hero container">
        <div className="inner-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
          <Link className="button" href="/#application">Оставить заявку <span>↗</span></Link>
        </div>
        <div className="inner-hero-image">
          <Image src={imageSrc} alt={imageAlt} fill sizes="(max-width: 800px) 100vw, 48vw" />
        </div>
      </section>

      <section className="inner-content container">
        <div className="section-heading">
          <span className="eyebrow">ЧЕМ МЫ ПОЛЕЗНЫ</span>
          <h2>Работаем для развития бизнеса</h2>
          <p>Практические направления работы бизнес-сообщества.</p>
        </div>
        <div className="inner-card-grid">
          {cards.map((card, index) => (
            <article className="inner-card" key={card.title}>
              <span className="inner-card-number">{card.number ?? `0${index + 1}`}</span>
              <span className="benefit-icon">↗</span>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-feature container">
        <div className="inner-feature-image">
          <Image src="/meeting.jpg" alt="Представители бизнеса на рабочей встрече" fill sizes="(max-width: 800px) 100vw, 48vw" />
        </div>
        <div className="inner-feature-copy">
          <span className="eyebrow">ДИАЛОГ И СОТРУДНИЧЕСТВО</span>
          <h2>{sectionTitle}</h2>
          <p>{sectionText}</p>
          <Link className="text-link" href="/contacts">Связаться с ассоциацией <span>↗</span></Link>
        </div>
      </section>

      <section className="inner-cta">
        <div className="container inner-cta-content">
          <div><span className="eyebrow eyebrow-light">СДЕЛАЕМ СЛЕДУЮЩИЙ ШАГ</span><h2>Ваш бизнес — часть сильного сообщества</h2></div>
          <Link className="button" href="/#application">Вступить в ассоциацию <span>↗</span></Link>
        </div>
      </section>
    </main>
  );
}
