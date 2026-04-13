import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { MdBed, MdSquareFoot } from 'react-icons/md';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { fetchHomes } from '../api/homes.js';
import { favoriteIdsToMap, getFavoriteIds, toggleFavoriteId } from '../utils/favorites.js';

const formatPrice = (price) =>
  'Kr. ' + Number(price).toLocaleString('da-DK');

const ENERGY_COLORS = {
  A: '#1a9e3f', B: '#4caf50', C: '#8bc34a',
  D: '#ffeb3b', E: '#ff9800', F: '#f44336', G: '#b71c1c',
};

const Boliger = () => {
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [favourites, setFavourites] = useState(() => favoriteIdsToMap(getFavoriteIds()));

  // Filter state
  const [typeFilter, setTypeFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState(15000000);
  const [minSize, setMinSize] = useState(0);

  useEffect(() => {
    let active = true;
    fetchHomes()
      .then((data) => { if (active) setHomes(data); })
      .catch(() => { if (active) setError('Vi kunne ikke hente boliger lige nu.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const toggleFav = (id) => {
    const nextIds = toggleFavoriteId(id);
    setFavourites(favoriteIdsToMap(nextIds));
  };

  const types = [...new Set(homes.map((h) => h.type).filter(Boolean))];

  const filtered = homes.filter((h) => {
    if (typeFilter && h.type !== typeFilter) return false;
    if (h.price > maxPrice) return false;
    if (h.livingspace < minSize) return false;
    return true;
  });

  return (
    <div className="boliger">

      {/* Filter bar */}
      <div className="boliger__filters">
        <h3 className="boliger__filters-title">Søg efter dit drømmehus</h3>
        <div className="boliger__filters-row">

          <div className="boliger__filter-group">
            <label htmlFor="type-filter">Ejendomstype</label>
            <select
              id="type-filter"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <option value="">Alle typer</option>
              {types.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="boliger__filter-group">
            <label htmlFor="price-filter">
              Prisinterval – maks.{' '}
              <strong>{formatPrice(maxPrice)}</strong>
            </label>
            <input
              id="price-filter"
              type="range"
              min={500000}
              max={15000000}
              step={100000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <div className="boliger__filter-group">
            <label htmlFor="size-filter">
              Størrelse – min.{' '}
              <strong>{minSize} m²</strong>
            </label>
            <input
              id="size-filter"
              type="range"
              min={0}
              max={500}
              step={10}
              value={minSize}
              onChange={(e) => setMinSize(Number(e.target.value))}
            />
          </div>

        </div>
      </div>

      {/* Results */}
      {loading && <p className="boliger__state">Henter boliger...</p>}
      {error   && <p className="boliger__state boliger__state--error">{error}</p>}
      {!loading && !error && filtered.length === 0 && (
        <p className="boliger__state">Ingen boliger matcher dit søgekriterie.</p>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="boliger__grid">
          {filtered.map((home) => (
            <article key={home.id} className="bolig-card">
              <div className="bolig-card__img-wrap">
                <NavLink to={`/homes/${home.id}`} className="bolig-card__image-link">
                  <img src={home.imageUrl} alt={home.address} className="bolig-card__img" />
                </NavLink>
                <button
                  className="bolig-card__fav"
                  onClick={() => toggleFav(home.id)}
                  aria-label="Gem som favorit"
                  type="button"
                >
                  {favourites[home.id] ? <FaHeart /> : <FaRegHeart />}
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
                    <MdBed /> {home.rooms} værelset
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
    </div>
  );
};

export default Boliger;
