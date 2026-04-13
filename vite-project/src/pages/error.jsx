import { NavLink } from 'react-router-dom';
import frameLogo from '../img/Frame.png';
import foot1 from '../img/foot1.png';
import foot2 from '../img/foot2.png';
import foot3 from '../img/foot3.png';
import foot4 from '../img/foot4.png';
import foot5 from '../img/foot5.png';
import foot6 from '../img/foot6.png';
import { FaChevronRight } from 'react-icons/fa';


const importantLinks = [
  { to: '/', label: ' Our Services' },
  { to: '/', label: ' Privacy' },
  { to: '/contact', label: ' Contact' },
  { to: '/agent-details', label: ' Meet Our Team' },
  { to: '/help-desk', label: ' Help Desk' },
];

const serviceLinks = [
  { to: '/properties', label: 'Our Services' },
  { to: '/login', label: 'Privacy' },
  { to: '/contact', label: 'Contact' },
  { to: '/agent-details', label: 'Meet Our Team' },
  { to: '/help-desk', label: 'Help Desk' },
];

const instagramPhotos = [foot1, foot2, foot3, foot4, foot5, foot6];

const ErrorPage = () => {
  return (
    <main className="error-page">
      <section className="error-page__hero">
        <div className="error-page__content">
          <h1 className="error-page__title">Hov!</h1>
          <h2>Du er havnet på en side som ikke findes!</h2>
          <p className="error-page__text">
            Det er vi kede af! Vi har enten ombestemt os til sted i mellemtiden, og det leder
            den på fejl.
          </p>
          <div className="error-page__actions">
            <NavLink to="/" className="error-page__button">
              Tilbage til forsiden
            </NavLink>
          </div>
        </div>
      </section>

      <footer className="error-footer">
        <div className="container error-footer__layout">
          <section className="error-footer__brand">
            <NavLink to="/" className="error-footer__logo" aria-label="Ghor Bari forside">
              <img src={frameLogo} alt="Ghor Bari logo" />
              <span>Ghor Bari</span>
            </NavLink>

            <p>
              There are many variations of passages of Lorem Ipsum available, but the majority have
              suffered alteration in some form.
            </p>

            <div className="error-footer__hours">
              <strong>Business Hour</strong>
              <span>Monday - Friday 10:00 am - 05:00 pm</span>
            </div>
          </section>

          <nav className="error-footer__nav" aria-label="Important links">
            <h3>Important Links</h3>
            <ul>
              {importantLinks.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to}> <FaChevronRight size={12}
                   style={{ marginRight: '8px' }} />{link.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="error-footer__nav" aria-label="Our services">
            <ul>
              {serviceLinks.map((link) => (
                <li key={`${link.to}-${link.label}`}>
                  <NavLink to={link.to}><FaChevronRight size={12} 
                  style={{ marginRight: '8px' }} /> {link.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <section className="error-footer__gallery" aria-label="Follow Instagram">
            <h3>Follow Instagram</h3>
            <div className="error-footer__photos">
              {instagramPhotos.map((photo, index) => (
                <img key={index} src={photo} alt={`Din Mægler preview ${index + 1}`} />
              ))}
            </div>
          </section>
        </div>

        <p className="error-footer__copyright">All Right Reserve @ Din Mægler 2026</p>
      </footer>
    </main>
  );
};

export default ErrorPage;
