import Link from 'next/link';
const topics = [
  { tag: 'СООБЩЕСТВО', title: 'Встречи предпринимателей и обмен опытом', text: 'Деловые встречи помогают участникам обсуждать общие вопросы, делиться практиками и находить новые контакты.', number: '01' },
  { tag: 'СОБЫТИЯ', title: 'Образовательные и деловые мероприятия', text: 'Следите за анонсами встреч, обучающих форматов и инициатив для предпринимателей региона.', number: '02' },
  { tag: 'ВОЗМОЖНОСТИ', title: 'Новые возможности для сотрудничества', text: 'Рассказываем о направлениях взаимодействия и возможностях, которые могут быть полезны бизнес-сообществу.', number: '03' },
];
export default function NewsPage() {
  return <main className="inner-page news-page">
    <section className="news-hero container"><span className="eyebrow">НОВОСТИ И СОБЫТИЯ</span><h1>Жизнь бизнес-сообщества</h1><p>Новости ассоциации, деловые встречи, события и возможности для предпринимателей Баткенской области.</p></section>
    <section className="container news-list"><div className="section-heading"><span className="eyebrow">ПОВЕСТКА СООБЩЕСТВА</span><h2>Что происходит</h2></div>
      {topics.map((item) => <article className="news-item" key={item.number}><span className="news-number">{item.number}</span><div className="news-copy"><span className="eyebrow">{item.tag}</span><h2>{item.title}</h2><p>{item.text}</p></div><span className="news-arrow">↗</span></article>)}
      <p className="news-note">Информация о конкретных мероприятиях будет добавляться по мере публикации новостей ассоциации.</p>
    </section>
    <section className="inner-cta"><div className="container inner-cta-content"><div><span className="eyebrow eyebrow-light">БУДЬТЕ НА СВЯЗИ</span><h2>Хотите стать частью сообщества?</h2></div><Link className="button" href="/#application">Оставить заявку <span>↗</span></Link></div></section>
  </main>;
}
