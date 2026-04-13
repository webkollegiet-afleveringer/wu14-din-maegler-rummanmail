import tilmeldImage from '../img/tilmeld.png';

const Newsletter = () => {
	return (
		<section className="newsletter" style={{ backgroundImage: `url(${tilmeldImage})` }}>
			<div className="container newsletter__inner">
				<p className="newsletter__text">
					Tilmeld dig vores nyhedsbrev og hold dig opdateret pa boligmarkedet
				</p>

				<form className="newsletter__form" onSubmit={(e) => e.preventDefault()}>
					<input type="email" placeholder="Indtaest din email adresse" aria-label="Email" />
					<button type="submit" aria-label="Send nyhedsbrev">
						→
					</button>
				</form>
			</div>
		</section>
	);
};

export default Newsletter;
