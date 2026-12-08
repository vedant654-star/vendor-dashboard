import { useState } from 'react';
import logo from '../assets/images/logo.png';
import './HomeFooter.css';

const trendingSearches = [
  'Kitchen Cabinets',
  'Kitchen Accessories',
  'Wardrobe',
  'Chairs',
  'Dining Table',
  'Bed',
  'Sofa',
  'Lights',
  'Chandeliers',
  'Lamps',
  'Marble',
  'Granite',
  'Tiles',
  'Furniture Fittings',
  'Door Hardware',
  'Locks',
  'Paints',
  'Finish',
  'Wallpaper',
  'Window Curtains',
  'Roller Blinds',
  'Curtain Fabrics',
  'Automation Systems',
  'Security Systems',
  'Decorative Glass',
  'Glass Doors',
  'Frameless Glass',
  'Wooden Doors',
  'Sliding Doors',
  'Panel Doors',
  'Wall Art',
  'Sculptures',
  'Decor Items',
  'POP',
  'Acoustic Panels',
  'PVC Ceiling',
  'Garden Landscaping',
  'Outdoor Lighting',
  'Water Features',
  'Sanitary Ware',
  'Shower Systems',
  'Plumbing Services',
  'Installation Services',
  'Insulation',
  'Shifting',
  'Packing Services',
  '3D Modeling',
  'Design Visualization',
  'Vastu Planning',
  'Energy Balancing',
  'Wooden Swings',
  'Metal Swings',
  'Jhula',
  'Structural Design',
  'Home Electrical Services',
  'Wiring Work',
  'Leakage Repair',
  'PU Coating',
  'Air Conditioning',
  'HVAC Systems',
  'Central Air Conditioning',
];

const popularCategories = [
  'Modular Kitchen & Wardrobe',
  'Furniture',
  'Lighting',
  'Tile & Marble',
  'Plywood Supplier',
  'Hardware & Accessories',
  'Paint & Finishes',
  'Curtains & Blinds',
  'Home Automation',
  'Glass & Mirror',
  'Doors & Frames',
  'Art & Décor',
  'False Ceiling & Partitions',
  'Landscape & Outdoor',
  'Plumbing & Sanitary',
  'Movers & Installers',
  '3D & Visualization',
  'Vastu Consultant',
  'Swings Manufacturer',
  'Carpenter',
  'Civil Engineer',
  'Electrician',
  'Waterproofing Contractor',
  'HVAC & Air Conditioning',
];

const popularCities = [
  'Ahmedabad',
  'Mumbai',
  'Bangalore',
  'Delhi',
  'Pune',
  'Chennai',
  'Hyderabad',
  'Kolkata',
];

const footerLinks = [
  {
    title: 'Trending Searches',
    links: ['Furniture', 'Lighting', 'Door & Frame', 'Plywood Supplier', 'Home Automation'],
  },
  {
    title: 'Quick Links',
    links: [
      'About Us',
      'Blogs',
      'Ranking algorithm',
      'Privacy Policy',
      'Terms & Conditions',
      'Refund & Cancellation Policy',
    ],
  },
];

const DirectoryGroup = ({ title, items, id }) => (
  <section className="directory-group" aria-labelledby={id}>
    <h2 id={id}>{title}</h2>
    <div className="directory-links">
      {items.map((item) => (
        <span className="directory-link" key={item}>
          {item}
        </span>
      ))}
    </div>
  </section>
);

const HomeFooter = () => {
  const [email, setEmail] = useState('');
  const [subscriptionMessage, setSubscriptionMessage] = useState('');

  const handleSubscribe = (event) => {
    event.preventDefault();
    setSubscriptionMessage('Newsletter sign-up is not available yet.');
  };

  return (
    <>
      <section className="home-directory" aria-label="Popular searches, categories, and cities">
        <div className="directory-container">
          <DirectoryGroup
            id="trending-searches-title"
            title="Trending Searches"
            items={trendingSearches}
          />
          <DirectoryGroup
            id="popular-categories-title"
            title="Popular Categories"
            items={popularCategories}
          />
          <DirectoryGroup id="popular-cities-title" title="Popular Cities" items={popularCities} />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img className="footer-logo" src={logo} alt="Top Interiors India" />
            <p>
              India&apos;s fastest-growing interior-architect platform, where architects connect
              directly with vendors in one click.
            </p>
            <div className="footer-socials" aria-label="Social media">
              <span role="img" aria-label="Instagram">◎</span>
              <span role="img" aria-label="Facebook">f</span>
              <span role="img" aria-label="LinkedIn">in</span>
              <span role="img" aria-label="YouTube">▷</span>
              <span role="img" aria-label="X">𝕏</span>
            </div>
          </div>

          {footerLinks.map((group) => (
            <nav className="footer-link-group" aria-label={group.title} key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="footer-newsletter">
            <h2>Newsletter</h2>
            <p>Want to stay up to date with TII? Please subscribe.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label className="visually-hidden" htmlFor="newsletter-email">
                Enter your email
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
            {subscriptionMessage && (
              <p className="newsletter-message" role="status">
                {subscriptionMessage}
              </p>
            )}
          </div>
        </div>
      </footer>
    </>
  );
};

export default HomeFooter;
