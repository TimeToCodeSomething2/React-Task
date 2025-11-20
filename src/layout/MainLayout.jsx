import { Link, NavLink } from 'react-router-dom'

export default function MainLayout({ children }) {
  return (
    <div className="app">
      <header className="header">
        <div className="container header__inner">
          <Link to="/" className="logo">
            <span className="logo__title">RECENSA</span>
            <span className="logo__subtitle">вентиляция и кондиционирование</span>
          </Link>

          <nav className="nav">
            <NavLink to="/about" className="nav__link">О компании</NavLink>
            <NavLink to="/equipment" className="nav__link">Оборудование</NavLink>
            <NavLink to="/solutions" className="nav__link">Решения</NavLink>
            <NavLink to="/cabinet/orders" className="nav__link">Заказы</NavLink>
          </nav>

          <div className="header__contacts">
            <a href="tel:+79999999999" className="header__phone">+7 999 999 99 99</a>
            <button className="btn btn--outline">Заказать звонок</button>
          </div>
        </div>
      </header>

      <main className="main">
        {children}
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__left">
            <div className="logo">
              <span className="logo__title">RECENSA</span>
              <span className="logo__subtitle">вентиляция и кондиционирование</span>
            </div>
            <span className="footer__copyright">copyright</span>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <div className="footer__title">О компании</div>
              <Link to="/about" className="footer__link">О компании</Link>
              <Link to="/solutions" className="footer__link">Решения</Link>
              <Link to="/equipment" className="footer__link">Оборудование</Link>
            </div>

            <div className="footer__col">
              <div className="footer__title">Информация</div>
              <a className="footer__link">Оплата и доставка</a>
              <Link to="/cabinet/orders" className="footer__link">Заказы</Link>
              <a className="footer__link">Новости</a>
            </div>

            <div className="footer__col footer__col--contacts">
              <div className="footer__title">Адрес</div>
              <a href="mailto:office@recensa.ru" className="footer__link">office@recensa.ru</a>
              <a href="tel:+79999999999" className="footer__link">+7 999 999 99 99</a>
              <button className="btn btn--outline footer__btn">Заказать звонок</button>

              <div className="footer__socials">
                <a
                  href="https://t.me/recensa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social"
                >
                  <img src="../../public/icons/telegram.svg" alt="Telegram" />
                </a>

                <a
                  href="https://wa.me/79999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social"
                >
                  <img src="../../public/icons/whatsapp.svg" alt="WhatsApp" />
                </a>
              </div>

            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
