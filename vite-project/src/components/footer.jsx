import { MdCall, MdLocationOn } from 'react-icons/md';
import { FaPaperPlane } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import logo from '../img/navlogo.png';

const quickLinks = [
  { to: '/boliger', label: 'Boliger til salg' },
  { to: '/maeglere', label: 'Mæglere' },
  { to: '/contact', label: 'Kontakt os' },
  { to: '/login', label: 'Log ind / bliv bruger' },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="container footer__layout">
          <section className="footer__brand">
            <NavLink to="/" className="footer__logo" aria-label="Din Mægler forside">
              <img src={logo} alt="Din Mægler" />
            </NavLink>

            <p className="footer__desc">
              There are many variations of passages of Lorem Ipsum available, but the majority have
              suffered alteration in some form, by injected humour, or randomised words.
            </p>

            <div className="footer__contact-list">
              <div className="footer__contact-item">
                <span className="footer__icon"><MdCall /></span>
                <div className="footer__contact-text">
                  <small>Ring til os</small>
                  <strong>+45 7070 4000</strong>
                </div>
              </div>

              <div className="footer__contact-item">
                <span className="footer__icon"><FaPaperPlane /></span>
                <div className="footer__contact-text">
                  <small>Send en mail</small>
                  <strong>4000@dinmaegler.com</strong>
                </div>
              </div>

              <div className="footer__contact-item">
                <span className="footer__icon"><MdLocationOn /></span>
                <div className="footer__contact-text">
                  <small>Butik</small>
                  <strong>Stændertorvet 78, 4000 Roskilde</strong>
                </div>
              </div>
            </div>

            <p className="footer__local">Din Mægler Roskilde, er din boligbutik i lokalområdet.</p>
          </section>

          <nav className="footer__links" aria-label="Footer links">
            <h4 className="footer__links-title">Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <aside className="footer__dms" aria-label="Membership information">
            <small>Medlem af</small>
            <strong>DMS</strong>
            <span>Dansk Mægler Sammenslutning</span>
          </aside>
        </div>
      </div>

      <div className="footer__bottom">
        <p className="footer__credit">All Rights Reserved by Din Mægler 2026</p>
      </div>
    </footer>
  );
};

export default Footer;
