import { useState } from 'react';
import './HomeHighlights.css';

const categories = [
  { name: 'Plumbing & Sanitary', icon: '🚿' },
  { name: 'False Ceiling & Partitions', icon: '🔨' },
  { name: 'Landscape & Outdoor', icon: '🌳' },
  { name: 'Civil Engineer', icon: '🏗️' },
  { name: 'Carpenter', icon: '🪚' },
  { name: 'Electrician', icon: '⚡' },
  { name: 'Kitchen & Wardrobe', icon: '🍴' },
  { name: 'Furniture', icon: '🛋️' },
  { name: 'Lighting', icon: '💡' },
  { name: 'Home Automation', icon: '🤖' },
  { name: 'Movers & Installers', icon: '🚚' },
  { name: '3D & Visualization', icon: '🧊' },
  { name: 'Vastu Consultant', icon: '🧭' },
];

const testimonials = [
  {
    name: 'Rajesh Patel',
    handle: '@rajesh_patel',
    quote:
      'Top Interiors India has completely transformed how we source custom furniture and fixtures. The vendors are highly professional and verified.',
  },
  {
    name: 'Anjali Sharma',
    handle: '@anjali_sharma',
    quote:
      'It is incredibly convenient to connect with designers and material suppliers. Sourced all false ceiling materials in just one click!',
  },
  {
    name: 'Vikram Malhotra',
    handle: '@vikram_malhotra',
    quote:
      'Outstanding platform for local vendors! The visibility our modular wardrobe listing received here has doubled our customer inquiries.',
  },
];

const HomeHighlights = () => {
  const [isCategoryMotionPaused, setIsCategoryMotionPaused] = useState(false);

  return (
    <div className="home-highlights">
      <section className="categories-section" aria-labelledby="categories-title">
        <div className="highlights-container">
          <header className="highlights-header categories-header">
            <div>
              <span className="highlights-eyebrow">Categories</span>
              <h2 id="categories-title">Construction &amp; Execution</h2>
            </div>
            <div className="category-slider-controls">
              <button
                type="button"
                className="category-motion-toggle"
                aria-pressed={isCategoryMotionPaused}
                onClick={() => setIsCategoryMotionPaused((paused) => !paused)}
              >
                {isCategoryMotionPaused ? 'Resume' : 'Pause'}
              </button>
            </div>
          </header>
          <div
            className={`categories-slider${isCategoryMotionPaused ? ' is-paused' : ''}`}
            aria-label="Construction and execution categories"
            role="region"
          >
            <div className="categories-track">
              {[false, true].map((isDuplicate) => (
                <div
                  className="categories-set"
                  key={isDuplicate ? 'duplicate' : 'primary'}
                  aria-hidden={isDuplicate}
                >
                  {categories.map((category) => (
                    <article className="category-card" key={category.name}>
                      <span className="category-icon" aria-hidden="true">
                        {category.icon}
                      </span>
                      <h3>{category.name}</h3>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section" aria-labelledby="testimonials-title">
        <div className="highlights-container">
          <header className="highlights-header">
            <span className="highlights-eyebrow">Feedback</span>
            <h2 id="testimonials-title">Testimonials</h2>
          </header>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <article className="testimonial-card" key={testimonial.handle}>
                <div className="testimonial-author">
                  <h3>{testimonial.name}</h3>
                  <div className="testimonial-rating" aria-label="5 out of 5 stars">
                    <span aria-hidden="true">★★★★★</span>
                  </div>
                  <p className="testimonial-handle">{testimonial.handle}</p>
                </div>
                <p className="testimonial-quote">{testimonial.quote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeHighlights;
