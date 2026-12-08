import './PopularLocations.css';
import ahmedabadImage from '../assets/images/Ahmedabad.jpg';
import mumbaiImage from '../assets/images/Mumbai.png';
import bangaloreImage from '../assets/images/Bangalore.png';
import delhiImage from '../assets/images/Delhi.jpg';

const PopularLocations = () => {
  const locations = [
    {
      id: 1,
      name: 'Ahmedabad',
      image: ahmedabadImage
    },
    {
      id: 2,
      name: 'Mumbai',
      image: mumbaiImage
    },
    {
      id: 3,
      name: 'Bangalore',
      image: bangaloreImage
    },
    {
      id: 4,
      name: 'Delhi',
      image: delhiImage
    }
  ];

  return (
    <section className="locations-section">
      <div className="locations-container">
        
        {/* Section Header */}
        <div className="locations-header">
          <span className="locations-subtitle">Location</span>
          <h2 className="locations-title">Explore Popular Location</h2>
        </div>

        {/* Cards Grid */}
        <div className="locations-grid">
          {locations.map((loc) => (
            <div className="location-card" key={loc.id}>
              <div className="image-wrapper">
                <img src={loc.image} alt={loc.name} />
              </div>
              <div className="location-name">
                {loc.name}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PopularLocations;