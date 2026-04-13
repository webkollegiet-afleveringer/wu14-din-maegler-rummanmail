import { FaHome } from 'react-icons/fa';
import { MdSell, MdLocationPin } from 'react-icons/md';
import { HiMiniUserGroup } from 'react-icons/hi2';
import family from '../img/38+.png';


const highlights = [
	{
		icon: <MdSell />,
		title: 'Bestil et salgstjek',
		text: 'Med et Din Maegler Salgstjek bliver du opdateret pa vaerdien af din bolig.',
	},
	{
		icon: <MdLocationPin />,
		title: '74 butikker',
		text: 'Hos Din Maegler er din bolig til salg i over 74 butikker, som er fordelt rundt om i Danmark.',
	},
	{
		icon: <HiMiniUserGroup />,
		title: 'Tilmeld kobberkartotek',
		text: 'Nar du er tilmeldt vores kobberkartotek, bliver du kontaktet inden en ny bolig bliver annonceret.',
	},
];

const Stats = () => {
	return (
		<section className="stats section-space">
			<div className="container">
				<div className="stats__top">
					<div className="family-visual">
						<img
							src={family}
							alt="Family in a new home"
						/>
						
					</div>

					<div className="stats__content">
						<h2>Vi har fulgt danskerne hjem i snart 4 artier</h2>
						<p className="intro">Det synes vi siger noget om os!</p>
						<p>
							It is a long established fact that a reader will be distracted by the readable
							content of a page when looking at its layout. The point of using Lorem Ipsum is that
							it has a normal distribution.
						</p>
						<div className="stats__numbers">
							<div>
								<FaHome />
								<strong>4829</strong>
								<span>boliger solgt</span>
							</div>
							<div>
								<MdSell />
								<strong>158</strong>
								<span>boliger til salg</span>
							</div>
						</div>
					</div>
				</div>

				<div className="stats__highlights">
					{highlights.map((item) => (
						<article key={item.title}>
							<div className="icon-box">{item.icon}</div>
							<h3>{item.title}</h3>
							<p>{item.text}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};

export default Stats;
