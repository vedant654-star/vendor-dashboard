import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularLocations from './components/PopularLocations'; // <-- Import new component
import HomeHighlights from './components/HomeHighlights';
import HomeFooter from './components/HomeFooter';

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      
      {/* New Section Added Here */}
      <PopularLocations />
      <HomeHighlights />
      <HomeFooter />
    </div>
  );
};

export default Home;