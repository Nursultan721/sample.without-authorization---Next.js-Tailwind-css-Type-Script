'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const links = [
  ['О нас', '/about'],
  ['Участники', '/participants'],
  ['Новости', '/news'],
  ['Услуги', '/services'],
  ['Инвесторам', '/investors'],
  ['Контакты', '/contacts'],
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Бизнес-ассоциация Баткенской области" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">БА</span>
          <span className="brand-copy"><strong>БИЗНЕС-АССОЦИАЦИЯ</strong><small>БАТКЕНСКОЙ ОБЛАСТИ</small></span>
        </Link>
        <nav className={`desktop-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Главная навигация">
          {links.map(([label, href]) => <Link className={pathname === href ? 'active' : ''} key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</Link>)}
        </nav>
        <div className="header-actions">
          <span className="language-label" aria-label="Текущий язык: русский">RU <span>⌄</span></span>
          <Link className="button button-small" href="/#application">Вступить</Link>
        </div>
        <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen}>
          <span/><span/>
        </button>
      </div>
    </header>
  );
};
