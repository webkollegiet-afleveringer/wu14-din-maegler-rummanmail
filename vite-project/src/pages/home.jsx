import Hero from '../components/hero.jsx';
import Stats from '../components/stats.jsx';
import HomeSearch from '../components/home-search.jsx';
import Newsletter from '../components/newsletter.jsx';
import Team from '../components/team.jsx';
import AppBanner from '../components/app-banner.jsx';

const Home = () => {
	return (
		<main>
			<Hero />
			<Stats />
			<HomeSearch />
			<Newsletter />
			<Team />
			<AppBanner />
		</main>
	);
};

export default Home;
