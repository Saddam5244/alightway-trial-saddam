import heroPlotsImg from '../assets/hero-plots.jpg';
import { HERO_STATS, PROJECT_INFO } from '../data/projectData';

export default function Hero({ onEnquireClick }) {
  return (
    <section id="home" className="hero-section" aria-label="Project overview">
      <img
        src={heroPlotsImg}
        alt="Aerial view of residential plots and landscaped central park in Aliganj, Lucknow"
        className="hero-bg-image"
      />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-center-wrap">
        <h1 className="hero-headline">
          PREMIUM PLOTS IN {PROJECT_INFO.locationShort}
        </h1>
        <p className="hero-subheadline">
          JUST 4 MINUTES FROM KAPOORTHALA CROSSING
        </p>

        <div className="hero-price-line">
          <span>Residential Plots Starting from</span>
          <strong>{PROJECT_INFO.priceFrom}</strong>
          <span>({PROJECT_INFO.ratePerSqFt})</span>
        </div>

        <div className="hero-accent-dash" aria-hidden="true" />

        <div className="hero-cta-row">
          <button
            type="button"
            className="btn-primary hero-cta-btn"
            onClick={onEnquireClick}
          >
            Enquire Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
            </svg>
          </button>
        </div>
      </div>

      <div className="hero-stats-bar">
        <div className="container">
          <div className="hero-stats-grid">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="hero-stat-item">
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
