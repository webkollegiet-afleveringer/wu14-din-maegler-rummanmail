import { useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { FaLinkedinIn } from 'react-icons/fa';
import { MdCall, MdEmail } from 'react-icons/md';
import { fetchAgentById } from '../api/agents.js';

const AgentDetails = () => {
  const { id } = useParams();
  const [agent, setAgent] = useState(null);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    let active = true;

    fetchAgentById(id)
      .then((data) => {
        if (active) {
          if (data) {
            setAgent(data);
            setError('');
          } else {
            setAgent(null);
            setError('Medarbejderen blev ikke fundet.');
          }
        }
      })
      .catch(() => {
        if (active) {
          setAgent(null);
          setError('Vi kunne ikke hente medarbejderens oplysninger lige nu.');
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  const isLoading = !error && (!agent || String(agent.id) !== String(id));

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  if (isLoading) {
    return (
      <main className="agent-details-page">
        <section className="container agent-details-page__content">
          <p className="maegler-state">Henter medarbejder...</p>
        </section>
      </main>
    );
  }

  if (error || !agent) {
    return (
      <main className="agent-details-page">
        <section className="container agent-details-page__content">
          <NavLink to="/maeglere" className="agent-details-page__back">← Tilbage til mæglere</NavLink>
          <p className="maegler-state maegler-state--error">{error || 'Medarbejderen blev ikke fundet.'}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="agent-details-page">
      <header className="agent-details-page__hero">
        <div className="container">
          <h2>Kontakt en medarbejder</h2>
        </div>
      </header>

      <section className="container agent-details-page__content">
        <NavLink to="/maeglere" className="agent-details-page__back">← Tilbage til mæglere</NavLink>

        <div className="agent-details-layout">
          <div className="agent-details-main">
            <article className="agent-profile-card">
              <div className="agent-profile-card__image-wrap">
                <img src={agent.imageUrl} alt={agent.name} className="agent-profile-card__image" />
              </div>

              <div className="agent-profile-card__content">
                <h3>{agent.name}</h3>
                <p className="agent-profile-card__title">{agent.title}</p>

                <div className="agent-profile-card__contact">
                  <a href={`tel:${agent.phone}`}>
                    <MdCall /> {agent.phone}
                  </a>
                  <a href={`mailto:${agent.email}`}>
                    <MdEmail /> {agent.email}
                  </a>
                  <a href={agent.linkedinUrl || 'https://www.linkedin.com'} target="_blank" rel="noreferrer">
                    <FaLinkedinIn /> LinkedIn
                  </a>
                </div>

                <div className="agent-profile-card__about">
                  <h4>Om {agent.name}</h4>
                  <p>{agent.description || 'Ingen beskrivelse tilgængelig endnu.'}</p>
                </div>
              </div>
            </article>

            <section className="agent-contact-panel">
              <h3>Kontakt {agent.name}</h3>

              <form className="contact-form agent-contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="agent-name">Navn</label>
                    <input
                      id="agent-name"
                      name="name"
                      type="text"
                      placeholder="Indtast navn"
                      value={form.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="agent-email">Email</label>
                    <input
                      id="agent-email"
                      name="email"
                      type="email"
                      placeholder="Indtast email"
                      value={form.email}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="agent-subject">Emne</label>
                  <input
                    id="agent-subject"
                    name="subject"
                    type="text"
                    placeholder="Hvad drejer din henvendelse sig om?"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="agent-message">Besked</label>
                  <textarea
                    id="agent-message"
                    name="message"
                    rows={5}
                    placeholder="Skriv din besked her..."
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="contact-form__submit">
                  Send besked
                </button>
              </form>
            </section>
          </div>

          <aside className="agent-details-sidebar">
            <div className="agent-search-card">
              <h4>Search Property</h4>
              <input type="text" placeholder="Search" />
            </div>

            <div className="agent-cta-card">
              <p>Find The Best Property For Rent Or Buy</p>
              <span>Call Us Now</span>
              <strong>+00 123 456 789</strong>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default AgentDetails;
