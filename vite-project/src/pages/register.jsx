import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import AuthHero from '../components/auth-hero.jsx';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <main className="login-page register-page">
      <AuthHero title="Account Register" />

      <section className="container login-page__body">
        <div className="login-card register-card">
          <h3>Opret bruger hos Din Mægler</h3>

          <form className="login-form register-form" onSubmit={handleSubmit}>
            <label className="login-form__field" htmlFor="register-name">
              <span>Fulde navn</span>
              <input
                id="register-name"
                name="fullName"
                type="text"
                placeholder="Fulde navn"
                value={formData.fullName}
                onChange={handleChange}
              />
            </label>

            <label className="login-form__field" htmlFor="register-email">
              <span>Email adresse</span>
              <input
                id="register-email"
                name="email"
                type="email"
                placeholder="Email adresse"
                value={formData.email}
                onChange={handleChange}
              />
            </label>

            <label className="login-form__field" htmlFor="register-password">
              <span>Password</span>
              <input
                id="register-password"
                name="password"
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
            </label>

            <label className="login-form__field" htmlFor="register-confirm-password">
              <span>Bekræft password</span>
              <input
                id="register-confirm-password"
                name="confirmPassword"
                type="password"
                placeholder="Bekræft password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </label>

            <button type="submit" className="login-form__submit">
              Opret bruger
            </button>
          </form>

          <p className="login-card__footer">
            Har du allerede en konto? <NavLink to="/login">Log ind</NavLink>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Register;
