import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import AuthHero from '../components/auth-hero.jsx';

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <main className="login-page">
      <AuthHero title="Account Login" currentLabel="Login" />

      <section className="container login-page__body">
        <div className="login-card">
          <h3>Log ind på din konto</h3>

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="login-form__field" htmlFor="login-email">
              <span>Email</span>
              <input
                id="login-email"
                name="email"
                type="email"
                placeholder="Email"
                value={credentials.email}
                onChange={handleChange}
              />
            </label>

            <label className="login-form__field" htmlFor="login-password">
              <span>Password</span>
              <input
                id="login-password"
                name="password"
                type="password"
                placeholder="Password"
                value={credentials.password}
                onChange={handleChange}
              />
            </label>

            <button type="submit" className="login-form__submit">
              Log ind
            </button>
          </form>

          <div className="login-social">
            <p>Log ind med</p>
            <div className="login-social__buttons">
              <button type="button" className="login-social__btn login-social__btn--google">
                Google
              </button>
              <button type="button" className="login-social__btn login-social__btn--facebook">
                Facebook
              </button>
              <button type="button" className="login-social__btn login-social__btn--twitter">
                Twitter
              </button>
            </div>
          </div>

          <p className="login-card__footer">
            Har du ikke en konto? <NavLink to="/register">Opret bruger</NavLink>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Login;
