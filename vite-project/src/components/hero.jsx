import heroImage from '../img/frontimg.jpg';

const Hero = () => {
	return (
		<section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
			<div className="hero__overlay" />
			<div className="container hero__content">
				<h1>Sog efter din drommebolig</h1>
				<div className="search-card">
					<p className="search-card__meta">Sog blandt 158 boliger til salg i 74 butikker</p>
					<label htmlFor="home-search">Hvad leder du efter bolig i forbindelse med?</label>
					<div className="search-field">
						<input
							id="home-search"
							type="text"
							placeholder="Sog pa placering, kommune, bygning, kaeder eller lignende"
						/>
						<button type="button">Sog</button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Hero;
