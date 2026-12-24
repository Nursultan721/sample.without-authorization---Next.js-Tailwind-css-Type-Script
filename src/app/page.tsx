'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FormEvent, useState } from 'react';

const benefits = [
  { title: 'Доступ к обучению и стади-турам', text: 'Семинары, тренинги и поездки к успешным предприятиям.' },
  { title: 'Деловые связи с предпринимателями региона', text: 'Встречи, форумы и знакомства с партнёрами.' },
];

const steps = [
  { title: 'Заявка на сайте', text: 'Заполнение формы — 5 минут, без документов.', time: 'Вы здесь' },
  { title: 'Звонок сотрудника', text: 'Уточним детали и ответим на вопросы.' },
  { title: 'Рассмотрение', text: 'Руководство решает до 5 рабочих дней.' },
  { title: 'Решение', text: 'При одобрении компания появляется в каталоге.' },
];

export default function Home() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      setError('Пожалуйста, проверьте обязательные поля.');
      return;
    }
    setError('');
    setSent(true);
    form.reset();
  }

  return (
    <main>
      <div className="container breadcrumb"><Link href="/">Главная</Link><span>/</span><span>Вступить в ассоциацию</span></div>

      <section className="hero container">
        <div className="hero-image">
          <Image src="/hero.jpg" alt="Горный пейзаж Баткенской области" fill priority sizes="(max-width: 768px) 100vw, 1400px" />
          <div className="hero-shade" />
          <div className="hero-content"><h1>Станьте частью<br/>бизнес-сообщества<br/>Баткена</h1><p>Ваши вопросы услышат госорганы, а компанию — партнёры и инвесторы.</p></div>
          <div className="hero-note">
            <div className="hero-note-row"><span className="note-icon">✓</span><div><strong>Заявка за 5 минут</strong><small>Без документов</small></div></div>
            <div className="hero-note-row"><span className="note-icon">✓</span><div><strong>Решение до 5 рабочих дней</strong><small>Сотрудник позвонит сам</small></div></div>
            <a className="button hero-note-button" href="#application"><span className="button-dot"/>Заполнить заявку <span>↓</span></a>
          </div>
        </div>
      </section>

      <section className="section container" id="about">
        <div className="section-heading"><h2>Зачем вступать</h2></div>
        <div className="benefits-grid">
          <div className="community-photo"><Image src="/meeting.jpg" alt="Деловая встреча представителей бизнеса" fill sizes="(max-width: 768px) 100vw, 40vw"/><div className="photo-caption"><strong>Ваши вопросы доходят до госорганов</strong><small>Ассоциация передаёт проблемы бизнеса и участвует в обсуждении решений</small></div></div>
          {benefits.map((benefit) => <article className="benefit-card" key={benefit.title}><span className="benefit-icon">✓</span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}
          <div className="stat-card"><strong>120<span>+</span></strong><p>компаний уже в каталоге участников —<br/> ваша будет следующей</p><a className="stat-arrow" href="#application" aria-label="Подать заявку">→</a></div>
        </div>
      </section>

      <section className="application-section" id="application">
        <div className="container application-layout">
          <aside className="application-aside">
            <h2>Заявка<br/>на вступление</h2>
            <div className="application-steps">
              {steps.map((step, index) => <div className={`application-step ${index === 0 ? 'current' : ''}`} key={step.title}><span className="step-marker">{index + 1}</span><div><strong>{step.title}{step.time && <em>{step.time}</em>}</strong><small>{step.text}</small></div></div>)}
            </div>
            <div className="contact-mini"><span>Есть вопросы?</span><a href="tel:+996707229299">+996 707 229 299</a><a href="mailto:ja.batken@gmail.com">ja.batken@gmail.com</a></div>
          </aside>
          <div className="form-card">
            {sent ? <div className="success-state" role="status" aria-live="polite"><span className="success-check">✓</span><h3>Спасибо! Заявка отправлена</h3><p>Ваши данные подготовлены. Представитель ассоциации свяжется с вами по указанным контактам.</p><button className="button" onClick={() => setSent(false)}>Вернуться к форме</button><small className="demo-note">Демонстрационный режим: для реальной отправки необходимо подключить серверную обработку формы.</small></div> : <form onSubmit={submitForm} noValidate>
              <div className="form-grid">
                <label className="full-field">Название компании *<input name="company" placeholder="Например, ОсОО «Баткен Агро»" required minLength={2}/></label>
                <label>ФИО представителя *<input name="name" placeholder="Фамилия, имя, отчество" required minLength={2}/></label>
                <label>Должность<input name="position" placeholder="Например, директор"/></label>
                <label>Телефон *<input name="phone" type="tel" placeholder="+996 XXX XXX XXX" required pattern="[+0-9() -]{9,}"/></label>
                <label>E-mail *<input name="email" type="email" placeholder="name@mail.com" required/></label>
                <label>Район *<select name="region" defaultValue="" required><option value="" disabled>Выберите район</option><option>Баткенский район</option><option>Кадамжайский район</option><option>Лейлекский район</option><option>г. Баткен</option><option>г. Кызыл-Кия</option><option>г. Сулюкта</option></select></label>
                <label>Отрасль *<select name="industry" defaultValue="" required><option value="" disabled>Выберите отрасль</option><option>Сельское хозяйство</option><option>Торговля</option><option>Производство</option><option>Строительство</option><option>Туризм и услуги</option><option>Транспорт и логистика</option><option>Другое</option></select></label>
                <label className="full-field">Краткое описание компании<textarea name="description" rows={3} placeholder="Чем занимается компания"/></label>
                <label className="full-field">Комментарий<textarea name="comment" rows={3} placeholder="Вопросы или пожелания"/></label>
              </div>
              <label className="consent"><input type="checkbox" required/> <span>Я соглашаюсь на обработку персональных данных в соответствии с Политикой конфиденциальности *</span></label>
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="form-submit-row"><button className="button submit-button" type="submit"><span className="button-dot"/>Отправить заявку <span>↗</span></button><small>* — обязательные поля</small></div>
            </form>}
          </div>
        </div>
      </section>
    </main>
  );
}
