import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MdBed, MdSquareFoot } from 'react-icons/md';
import { FaHeart } from 'react-icons/fa';
import { fetchHomes } from '../api/homes.js';
import { favoriteIdsToMap, getFavoriteIds, toggleFavoriteId } from '../utils/favorites.js';

const formatPrice = (price) => `Kr. ${Number(price).toLocaleString('da-DK')}`;

const ENERGY_COLORS = {
  A: '#1a9e3f',
  B: '#4caf50',
  C: '#8bc34a',
  D: '#ffeb3b',
  E: '#ff9800',
  F: '#f44336',
  G: '#b71c1c',
};

const About = () => {
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favourites, setFavourites] = useState(() => favoriteIdsToMap(getFavoriteIds()));

  useEffect(() => {
    let active = true;

    fetchHomes()
      .then((data) => {
        if (active) {
          setHomes(data);
        }
      })
      .catch(() => {
        if (active) {
          setError('Vi kunne ikke hente dine favoritter lige nu.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const favouriteHomes = homes.filter((home) => favourites[home.id]);

  const handleToggle = (id) => {
    const nextIds = toggleFavoriteId(id);
    setFavourites(favoriteIdsToMap(nextIds));
  };

  return (
    <main className="simple-page container section-space">
      <div className="simple-page__header">
        <h2>Mine favoritter</h2>
        <p>Her kan du se de boliger, du har gemt som favorit.</p>
      </div>

      {loading && <p className="boliger__state">Henter favoritter...</p>}
      {error && <p className="boliger__state boliger__state--error">{error}</p>}

      {!loading && !error && favouriteHomes.length === 0 && (
        <div className="simple-page__empty">
          <p className="boliger__state">Du har ingen favoritter endnu.</p>
          <NavLink to="/boliger" className="simple-page__cta">
            Se boliger til salg
          </NavLink>
        </div>
      )}

      {!loading && !error && favouriteHomes.length > 0 && (
        <div className="boliger__grid">
          {favouriteHomes.map((home) => (
            <article key={home.id} className="bolig-card">
              <div className="bolig-card__img-wrap">
                <NavLink to={`/homes/${home.id}`} className="bolig-card__image-link">
                  <img src={home.imageUrl} alt={home.address} className="bolig-card__img" />
                </NavLink>
                <button
                  className="bolig-card__fav"
                  onClick={() => handleToggle(home.id)}
                  aria-label="Fjern fra favoritter"
                  type="button"
                >
                  <FaHeart />
                </button>
              </div>

              <div className="bolig-card__body">
                <h3 className="bolig-card__address">
                  <NavLink to={`/homes/${home.id}`}>{home.address}</NavLink>
                </h3>
                <p className="bolig-card__city">{home.city}</p>
                <p className="bolig-card__type">
                  {home.type}
                  {home.livingspace ? ` • Gulvareal: ${home.livingspace} m²` : ''}
                </p>

                <div className="bolig-card__facts">
                  <span>
                    {home.energylabel && (
                      <span
                        className="bolig-card__energy"
                        style={{ background: ENERGY_COLORS[home.energylabel] || '#888' }}
                      >
                        {home.energylabel}
                      </span>
                    )}
                    <MdBed /> {home.rooms} værelser
                  </span>
                  <span><MdSquareFoot /> {home.livingspace} m²</span>
                </div>

                <div className="bolig-card__footer-row">
                  <p className="bolig-card__price">{formatPrice(home.price)}</p>
                  <NavLink to={`/homes/${home.id}`} className="bolig-card__link">
                    Se detaljer
                  </NavLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default About;
