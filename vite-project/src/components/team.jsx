import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../style/main.scss';

const Team = () => {
  const [agents, setAgents] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await fetch('https://dinmaegler.onrender.com/agents');
        const data = await res.json();
        setAgents(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchAgents();
  }, []);

  const visibleAgents = showAll ? agents : agents.slice(0, 3);

  return (
    <section className="team">
      <div className="container">
        <div className="team__header">
          <h2 className="team__title">Mød vores engagerede medarbejdere</h2>
          <p className="team__subtitle">
            Din Mægler er garnet for altid altid uloudammet assistance i dit boligsalg.<br />
            Kontakt en af vores medarbjedrne.
          </p>
        </div>

        <div className="team__grid">
          {visibleAgents.map((agent) => (
            <div key={agent.id} className="agent-card">
              <NavLink to={`/agents/${agent.id}`} className="agent-card__image-wrap">
                <img
                  src={agent.image?.url}
                  alt={agent.name}
                  className="agent-card__image"
                />
              </NavLink>
              <div className="agent-card__body">
                <h3 className="agent-card__name">
                  <NavLink to={`/agents/${agent.id}`}>{agent.name}</NavLink>
                </h3>
                <p className="agent-card__title">{agent.title}</p>
                <div className="agent-card__links">
                  <a href={`mailto:${agent.email}`} aria-label="Email" className="agent-card__link">
                    ✉
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="agent-card__link">
                    in
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="team__button-wrapper">
          {!showAll ? (
            <button className="team__button" onClick={() => setShowAll(true)}>
              Se alle mæglere
            </button>
          ) : (
            <button className="team__button" onClick={() => setShowAll(false)}>
              Vis færre
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Team;
