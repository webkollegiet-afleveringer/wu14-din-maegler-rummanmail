import { useState } from 'react';
import { MdCall, MdLocationOn } from 'react-icons/md';
import { FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    newsletter: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic can be wired here
  };

  return (
    <main className="contact-page">

      {/* Hero banner */}
      <header className="contact-page__hero">
        <div className="container">
          <h2>Kontakt os</h2>
        </div>
      </header>

      {/* Form + info */}
      <section className="container contact-page__body">
        <div className="contact-page__intro">
          <h3>Vi sidder klar til at besvare dine spørgsmål</h3>
          <p>
            Der kan opstå tvivl om mange ting når man gerne vil, eller er i gang med at sælge sin bolig.
            Vores medarbejdere sidder klar alle ugens dage til at svare på dine spørgsmål.
          </p>
        </div>

        <div className="contact-page__columns">

          {/* Left – form */}
          <div className="contact-page__form-wrap">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="name">Navn</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Indtast navn"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact-form__field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Indtast email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="subject">Emne</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Hvad drejer din henvendelse sig om?"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="message">Besked</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Skriv din besked her..."
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <label className="contact-form__checkbox">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={form.newsletter}
                  onChange={handleChange}
                />
                Ja tak, jeg vil gerne modtage Din Mæglers nyhedsbrev.
              </label>

              <button type="submit" className="contact-form__submit">
                Send besked
              </button>
            </form>
          </div>

          {/* Right – contact info */}
          <aside className="contact-page__info">
            <div className="contact-info-card">
              <span className="contact-info-card__icon"><MdCall /></span>
              <div>
                <strong>Ring til os</strong>
                <p>++ 45 7070 4000</p>
              </div>
            </div>
            <div className="contact-info-card">
              <span className="contact-info-card__icon"><FaPaperPlane /></span>
              <div>
                <strong>Send en mail</strong>
                <p>4000@dinmaegler.dk</p>
              </div>
            </div>
            <div className="contact-info-card">
              <span className="contact-info-card__icon"><MdLocationOn /></span>
              <div>
                <strong>Besøg butikken</strong>
                <p>Stændertorvet 78,<br />4000 Roskilde</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Google Map */}
      <div className="contact-page__map">
        <iframe
          title="Din Mægler Roskilde"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2244.609507538577!2d12.076400776886645!3d55.64197177310617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46524e0b25c7317b%3A0x4c4d7b7a7c6a1234!2sStændertorvet%2078%2C%204000%20Roskilde%2C%20Denmark!5e0!3m2!1sen!2sdk!4v1700000000000!5m2!1sen!2sdk"
          width="100%"
          height="420"
          style={{ border: 0, display: 'block' }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

    </main>
  );
};

export default Contact;
