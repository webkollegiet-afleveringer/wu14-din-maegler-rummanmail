import { useEffect, useMemo, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { FaEnvelope, FaHeart, FaPhoneAlt, FaRegHeart } from 'react-icons/fa';
import {
  MdBed,
  MdChevronLeft,
  MdChevronRight,
  MdClose,
  MdLayers,
  MdLocationOn,
  MdPhotoLibrary,
  MdSquareFoot,
} from 'react-icons/md';
import { fetchHomeById } from '../api/homes.js';

const FAV_STORAGE_KEY = 'favouriteHomes';
const formatCurrency = (value) => `Kr. ${Number(value || 0).toLocaleString('da-DK')}`;

const HomeDetails = () => {
  const { id } = useParams();
  const [home, setHome] = useState(null);
  const [error, setError] = useState('');
  const [modalView, setModalView] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isFavourite, setIsFavourite] = useState(false);

  const galleryImages = useMemo(() => {
    if (!home) return [];
    return home.images?.length ? home.images : [home.imageUrl].filter(Boolean);
  }, [home]);

  useEffect(() => {
    let active = true;

    fetchHomeById(id)
      .then((data) => {
        if (active) {
          if (data) {
            setHome(data);
            setError('');
            setActiveImageIndex(0);

            try {
              const savedHomes = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || '[]');
              setIsFavourite(savedHomes.some((item) => item.id === data.id));
            } catch {
              setIsFavourite(false);
            }
          } else {
            setHome(null);
            setIsFavourite(false);
            setError('Boligen blev ikke fundet.');
          }
        }
      })
      .catch(() => {
        if (active) {
          setHome(null);
          setIsFavourite(false);
          setError('Vi kunne ikke hente boligdetaljerne lige nu.');
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  const isLoading = !error && (!home || String(home.id) !== String(id));

  useEffect(() => {
    if (!modalView) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalView(null);
      }

      if (modalView === 'gallery' && event.key === 'ArrowLeft' && galleryImages.length > 1) {
        setActiveImageIndex((previous) =>
          previous === 0 ? galleryImages.length - 1 : previous - 1,
        );
      }

      if (modalView === 'gallery' && event.key === 'ArrowRight' && galleryImages.length > 1) {
        setActiveImageIndex((previous) => (previous + 1) % galleryImages.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [galleryImages.length, modalView]);

  const openGallery = (index = 0) => {
    if (!galleryImages.length) return;
    setActiveImageIndex(index);
    setModalView('gallery');
  };

  const openFloorplan = () => {
    if (home?.floorplanUrl) {
      setModalView('floorplan');
      return;
    }

    openGallery(activeImageIndex);
  };

  const openMap = () => {
    if (home?.lat && home?.long) {
      setModalView('map');
      return;
    }

    scrollToInfo();
  };

  const showPreviousImage = () => {
    if (galleryImages.length < 2) return;
    setActiveImageIndex((previous) =>
      previous === 0 ? galleryImages.length - 1 : previous - 1,
    );
  };

  const showNextImage = () => {
    if (galleryImages.length < 2) return;
    setActiveImageIndex((previous) => (previous + 1) % galleryImages.length);
  };

  const scrollToInfo = () => {
    const detailsSection = document.getElementById('home-details-summary');
    detailsSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleFavourite = () => {
    if (!home) return;

    try {
      const savedHomes = JSON.parse(localStorage.getItem(FAV_STORAGE_KEY) || '[]');
      const alreadySaved = savedHomes.some((item) => item.id === home.id);

      const nextHomes = alreadySaved
        ? savedHomes.filter((item) => item.id !== home.id)
        : [
            ...savedHomes,
            {
              id: home.id,
              address: home.address,
              city: home.city,
              price: home.price,
              imageUrl: home.imageUrl,
              type: home.type,
            },
          ];

      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(nextHomes));
      setIsFavourite(!alreadySaved);
    } catch {
      setIsFavourite((previous) => !previous);
    }
  };

  const renderGalleryActions = (isModal = false) => (
    <div className={`home-details__gallery-toolbar${isModal ? ' home-details__gallery-toolbar--modal' : ''}`}>
      <button
        type="button"
        className={`home-details__gallery-action${modalView === 'gallery' ? ' home-details__gallery-action--active' : ''}`}
        onClick={() => openGallery(activeImageIndex)}
        aria-label="Åbn billedgalleri"
      >
        <MdPhotoLibrary />
      </button>
      <button
        type="button"
        className={`home-details__gallery-action${modalView === 'floorplan' ? ' home-details__gallery-action--active' : ''}`}
        onClick={() => {
          openFloorplan();
        }}
        aria-label="Vis plantegning"
      >
        <MdLayers />
      </button>
      <button
        type="button"
        className={`home-details__gallery-action${modalView === 'map' ? ' home-details__gallery-action--active' : ''}`}
        onClick={openMap}
        aria-label="Vis kort"
      >
        <MdLocationOn />
      </button>
      <button
        type="button"
        className={`home-details__gallery-action${isFavourite ? ' home-details__gallery-action--active' : ''}`}
        onClick={toggleFavourite}
        aria-label="Gem som favorit"
      >
        {isFavourite ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  );

  if (isLoading) {
    return (
      <main className="home-details-page">
        <section className="container home-details">
          <p className="boliger__state">Henter boligdetaljer...</p>
        </section>
      </main>
    );
  }

  if (error || !home) {
    return (
      <main className="home-details-page">
        <section className="container home-details">
          <NavLink to="/boliger" className="home-details__back">← Tilbage til boliger</NavLink>
          <p className="boliger__state boliger__state--error">{error || 'Boligen blev ikke fundet.'}</p>
        </section>
      </main>
    );
  }

  return (
    <main className="home-details-page">
      <section className="container home-details">
        <NavLink to="/boliger" className="home-details__back">← Tilbage til boliger</NavLink>

        <div className="home-details__hero-frame">
          <button
            type="button"
            className="home-details__hero-button"
            onClick={() => openGallery(0)}
            aria-label={`Åbn galleri for ${home.address}`}
          >
            <img
              className="home-details__hero-image"
              src={galleryImages[activeImageIndex] || home.imageUrl}
              alt={home.address}
            />
          </button>
          {renderGalleryActions()}
        </div>

        <div className="home-details__summary" id="home-details-summary">
          <div className="home-details__address-block">
            <h1>{home.address}</h1>
            {home.address2 && <p className="home-details__subaddress">{home.address2}</p>}

            <div className="home-details__meta">
              <span><MdLocationOn /> {home.city}</span>
              <span><MdBed /> {home.rooms} rum</span>
              <span><MdSquareFoot /> {home.livingspace} m²</span>
            </div>
          </div>

          <div className="home-details__price-box">
            <span>Kontantpris</span>
            <strong>{formatCurrency(home.price)}</strong>
          </div>
        </div>

        <div className="home-details__layout">
          <div className="home-details__main">
            <section className="home-details__panel">
              <h2>Bolig information</h2>
              <div className="home-details__stats">
                <div className="home-details__stat"><span>Sagsnummer</span><strong>{home.id.slice(-8)}</strong></div>
                <div className="home-details__stat"><span>Boligareal</span><strong>{home.livingspace} m²</strong></div>
                <div className="home-details__stat"><span>Grundareal</span><strong>{home.lotsize} m²</strong></div>
                <div className="home-details__stat"><span>Kælder</span><strong>{home.basementsize} m²</strong></div>
                <div className="home-details__stat"><span>Værelser</span><strong>{home.rooms}</strong></div>
                <div className="home-details__stat"><span>Type</span><strong>{home.type || '-'}</strong></div>
                <div className="home-details__stat"><span>Byggeår</span><strong>{home.built || '-'}</strong></div>
                <div className="home-details__stat"><span>Ombygget</span><strong>{home.remodel || '-'}</strong></div>
                <div className="home-details__stat"><span>Energimærke</span><strong>{home.energylabel || '-'}</strong></div>
              </div>
            </section>

            <section className="home-details__panel">
              <h2>Beskrivelse</h2>
              <div className="home-details__description">
                {home.description.split('\n').filter(Boolean).map((paragraph, index) => (
                  <p key={`${home.id}-paragraph-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>
          </div>

          <aside className="home-details__sidebar">
            <section className="home-details__panel">
              <h2>Økonomi</h2>
              <div className="home-details__economy-grid">
                <div className="home-details__stat"><span>Udbetaling</span><strong>{formatCurrency(home.payment)}</strong></div>
                <div className="home-details__stat"><span>Brutto pr. md.</span><strong>{formatCurrency(home.gross)}</strong></div>
                <div className="home-details__stat"><span>Netto pr. md.</span><strong>{formatCurrency(home.netto)}</strong></div>
                <div className="home-details__stat"><span>Ejerudgift</span><strong>{formatCurrency(home.cost)}</strong></div>
              </div>
            </section>

            <section className="home-details__panel agent-card">
              <h2>Ansvarlig mægler</h2>
              <div className="agent-card__top">
                <img src={home.agent.imageUrl} alt={home.agent.name} />
                <div>
                  <strong>{home.agent.name}</strong>
                  <p>{home.agent.title}</p>
                </div>
              </div>

              <div className="agent-card__contact">
                <a href={`tel:${home.agent.phone}`}><FaPhoneAlt /> {home.agent.phone}</a>
                <a href={`mailto:${home.agent.email}`}><FaEnvelope /> {home.agent.email}</a>
              </div>

              {home.agent.description && <p className="agent-card__description">{home.agent.description}</p>}
            </section>
          </aside>
        </div>
      </section>

      {modalView && (
        <div className="home-gallery-modal" role="dialog" aria-modal="true" onClick={() => setModalView(null)}>
          <div className="home-gallery-modal__dialog" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="home-gallery-modal__close"
              onClick={() => setModalView(null)}
              aria-label="Luk galleri"
            >
              <MdClose />
            </button>

            {modalView === 'gallery' && galleryImages.length > 1 && (
              <button
                type="button"
                className="home-gallery-modal__nav home-gallery-modal__nav--prev"
                onClick={showPreviousImage}
                aria-label="Forrige billede"
              >
                <MdChevronLeft />
              </button>
            )}

            {modalView === 'map' ? (
              <div className="home-gallery-modal__map-wrap">
                <iframe
                  title={`${home.address} map`}
                  src={`https://www.google.com/maps?q=${home.lat},${home.long}&z=15&output=embed`}
                  className="home-gallery-modal__map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <img
                className={`home-gallery-modal__image${modalView === 'floorplan' ? ' home-gallery-modal__image--floorplan' : ''}`}
                src={modalView === 'floorplan' ? (home.floorplanUrl || galleryImages[activeImageIndex] || home.imageUrl) : (galleryImages[activeImageIndex] || home.imageUrl)}
                alt={modalView === 'floorplan' ? `${home.address} plantegning` : `${home.address} billede ${activeImageIndex + 1}`}
              />
            )}

            {modalView === 'gallery' && galleryImages.length > 1 && (
              <button
                type="button"
                className="home-gallery-modal__nav home-gallery-modal__nav--next"
                onClick={showNextImage}
                aria-label="Næste billede"
              >
                <MdChevronRight />
              </button>
            )}

            {modalView === 'map' && (
              <p className="home-gallery-modal__map-caption">{home.address}, {home.city}</p>
            )}

            {renderGalleryActions(true)}
          </div>
        </div>
      )}
    </main>
  );
};

export default HomeDetails;
