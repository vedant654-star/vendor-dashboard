import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay">
        <h1 className="hero-title">Find Verified Vendor</h1>

        {/* Search Bar Container */}
        <div className="search-bar-container">
          
          {/* Dropdown 1: State */}
          <div className="search-field">
            <select defaultValue="">
              <option value="" disabled>State</option>
              <option value="maharashtra">Maharashtra</option>
              <option value="delhi">Delhi</option>
              <option value="karnataka">Karnataka</option>
            </select>
          </div>

          {/* Dropdown 2: City */}
          <div className="search-field">
            <select defaultValue="">
              <option value="" disabled>City</option>
              <option value="mumbai">Mumbai</option>
              <option value="pune">Pune</option>
              <option value="bangalore">Bangalore</option>
            </select>
          </div>

          {/* Dropdown 3: Category */}
          <div className="search-field">
            <select defaultValue="">
              <option value="" disabled>Category</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="modular">Modular Kitchen</option>
            </select>
          </div>

          {/* Search Button */}
          <button className="search-btn">
             {/* Simple SVG Search Icon */}
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
             </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;