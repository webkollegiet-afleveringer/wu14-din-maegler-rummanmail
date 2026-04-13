import MaeglerList from '../components/maegler-list.jsx';

const Properties = () => {
	return (
		<main className="maegler-page">
			<header className="maegler-page__hero">
				<div className="container">
					<h2>Medarbejdere i Roskilde</h2>
				</div>
			</header>

			<section className="container section-space">
				<header className="maegler-page__header">
					<p>Find den rette mægler og kontakt os direkte.</p>
				</header>
				<MaeglerList />
			</section>
		</main>
	);
};

export default Properties;
