import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FaLinkedinIn } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { fetchAgents } from '../api/agents.js';

const MaeglerList = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadAgents = async () => {
      try {
        const items = await fetchAgents();

        if (isMounted) {
          setAgents(items);
        }
      } catch {
        if (isMounted) {
          setError('Vi kunne ikke hente mæglerdata lige nu.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadAgents();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <p className="maegler-state">Henter mæglere...</p>;
  }

  if (error) {
    return <p className="maegler-state maegler-state--error">{error}</p>;
  }

  if (!agents.length) {
    return <p className="maegler-state">Ingen mæglere fundet.</p>;
  }

  return (
    <div className="team__grid maegler-grid">
      {agents.map((agent) => (
        <article key={agent.id} className="agent-card">
          <NavLink to={`/agents/${agent.id}`} className="agent-card__image-wrap">
            <img
              src={agent.imageUrl}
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
              {agent.email && (
                <a
                  href={`mailto:${agent.email}`}
                  aria-label={`Send mail til ${agent.name}`}
                  className="agent-card__link"
                >
                  <MdEmail />
                </a>
              )}
              <a
                href={agent.linkedinUrl || 'https://www.linkedin.com'}
                target="_blank"
                rel="noreferrer"
                aria-label={`Se ${agent.name} på LinkedIn`}
                className="agent-card__link"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default MaeglerList;
