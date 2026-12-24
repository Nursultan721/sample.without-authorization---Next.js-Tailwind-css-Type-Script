import Link from 'next/link';

export const Footer = () => (
  <footer className="site-footer">
    <div className="container footer-top">
      <div className="footer-brand">
        <div className="brand brand-light"><span className="brand-mark">ББА</span><span className="brand-copy"><strong>БАТКЕНСКАЯ БИЗНЕС</strong><small>АССОЦИАЦИЯ</small></span></div>
        <p>Объединяем предпринимателей Баткенской области и создаём возможности для развития бизнеса.</p>
        <div className="socials" aria-label="Социальные сети"><span>◎</span><span>f</span><span>◉</span></div>
      </div>
      <div className="footer-column"><strong>Навигация</strong><Link href="/about">О нас</Link><Link href="/participants">Участники</Link><Link href="/news">Новости</Link><Link href="/services">Услуги</Link><Link href="/investors">Инвесторам</Link><Link href="/contacts">Контакты</Link></div>
      <div className="footer-column"><strong>Контакты</strong><span>г. Баткен, ул. Нургазиева, 10</span><a href="tel:+996707229299">+996 707 229 299</a><a href="mailto:ja.batken@gmail.com">ja.batken@gmail.com</a></div>
    </div>
    <div className="footer-word">БАТКЕН</div>
    <div className="container footer-bottom"><span>© 2026 Баткенская бизнес-ассоциация</span><span>Политика конфиденциальности</span></div>
  </footer>
);
