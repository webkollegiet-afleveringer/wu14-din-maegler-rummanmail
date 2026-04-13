import { NavLink } from 'react-router-dom';
import { FaPaperPlane } from 'react-icons/fa';
import { MdCall } from 'react-icons/md';
import { HiOutlineLockClosed } from 'react-icons/hi2';
import logo from '../img/navlogo.png';

const navItems = [
  { to: '/boliger', label: 'Boliger til salg' },
  { to: '/maeglere', label: 'Mæglere' },
  { to: '/favoritter', label: 'Mine favoritter' },
  { to: '/contact', label: 'Kontakt os' },
];

const Navbar = () => {
  return (
    <header className="site-header">
      <div className="top-strip">
        <div className="container top-strip__inner">
          <div className="top-strip__contacts">
            <a href="mailto:4000@dinmaegler.com">
              <FaPaperPlane />
              4000@dinmaegler.com
            </a>
            <a href="tel:+4570704000">
              <MdCall />
              +45 7070 4000
            </a>
          </div>
          <NavLink to="/login" className="login-btn">
            <HiOutlineLockClosed />
            Log ind
          </NavLink>
        </div>
      </div>

      <nav className="main-nav">
        <div className="container main-nav__inner">
          <NavLink to="/" className="brand" end>
            <img src={logo} alt="Din Maegler" />
          </NavLink>
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  end={item.to === '/'}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
