import { NavLink } from 'react-router-dom';

const AuthHero = ({ title, currentLabel }) => {
  return (
    <header className="login-page__hero">
      <div className="container login-page__hero-inner">
        <div className="login-page__hero-copy">
          <h2>{title}</h2>
          <p>
            <NavLink to="/">Home</NavLink>
            <span>/</span>
            <span>{currentLabel}</span>
          </p>
        </div>
      </div>
    </header>
  );
};

export default AuthHero;
