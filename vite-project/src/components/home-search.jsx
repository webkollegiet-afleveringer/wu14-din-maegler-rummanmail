import { useEffect, useState } from "react";
import "../style/main.scss";

const Homes = () => {
  const [homes, setHomes] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchHomes = async () => {
      try {
        const res = await fetch("https://dinmaegler.onrender.com/homes");
        const data = await res.json();
        setHomes(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchHomes();
  }, []);

  const visibleHomes = showAll ? homes : homes.slice(0, 4);

  return (
    <div className="homes">
      <h2 className="homes__title">Udvalgte Boliger</h2>

      <div className="homes__grid">
        {visibleHomes.map((home) => (
          <div key={home.id} className="home">
            <img
              className="home__image"
              src={home.images[0]?.url}
              alt={home.adress1}
            />

            <div className="home__content">
              <h3 className="home__address">{home.adress1}</h3>
              <p className="home__city">{home.city}</p>

              <p className="home__details">
                {home.type} • {home.livingspace} m²
              </p>

              <p className="home__price">Kr. {home.price}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="homes__button-wrapper">
        {!showAll ? (
          <button className="homes__button" onClick={() => setShowAll(true)}>
            Se alle boliger
          </button>
        ) : (
          <button className="homes__button" onClick={() => setShowAll(false)}>
            Vis færre
          </button>
        )}
      </div>
    </div>
  );
};

export default Homes;