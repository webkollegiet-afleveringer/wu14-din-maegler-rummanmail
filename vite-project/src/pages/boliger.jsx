import Boliger from '../components/boliger-list.jsx';

const BoligerPage = () => {
  return (
    <main className="boliger-page">

      <header className="boliger-page__hero">
        <div className="container">
          <h2>Boliger til salg</h2>
        </div>
      </header>

      <section className="container boliger-page__content">
        <Boliger />
      </section>

    </main>
  );
};

export default BoligerPage;
