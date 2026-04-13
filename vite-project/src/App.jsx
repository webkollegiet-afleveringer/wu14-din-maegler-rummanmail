import { matchPath, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/navbar.jsx';
import Home from './pages/home.jsx';
import BoligerPage from './pages/boliger.jsx';
import Properties from './pages/properties.jsx';
import About from './pages/about.jsx';
import Contact from './pages/contact.jsx';
import Login from './pages/login.jsx';
import Register from './pages/register.jsx';
import HomeDetails from './pages/home-details.jsx';
import AgentDetails from './pages/agent-details.jsx';
import ErrorPage from './pages/error.jsx';
import Footer from './components/footer.jsx';

const globalFooterRoutes = [
  '/',
  '/home',
  '/boliger',
  '/maeglere',
  '/properties',
  '/about',
  '/favoritter',
  '/contact',
  '/login',
  '/register',
  '/homes/:id',
  '/agents/:id',
];

function App() {
  const location = useLocation();
  const showGlobalFooter = globalFooterRoutes.some((path) =>
    matchPath({ path, end: true }, location.pathname)
  );

  return (
    <div className="app-shell">
      <Navbar />
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/boliger" element={<BoligerPage />} />
          <Route path="/maeglere" element={<Properties />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/about" element={<About />} />
          <Route path="/favoritter" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/error" element={<ErrorPage />} />
          <Route path="/homes/:id" element={<HomeDetails />} />
          <Route path="/agents/:id" element={<AgentDetails />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </div>
      {showGlobalFooter && <Footer />}
    </div>
  );
}

export default App;