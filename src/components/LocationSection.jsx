import { LOCATION_LANDMARKS, PROJECT_INFO } from '../data/projectData';

export default function LocationSection() {
  return (
    <section id="location" className="section section-surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Location &amp; Connectivity</span>
          <h2 className="section-title">
            Well-Connected Address in Aliganj, Lucknow
          </h2>
          <p className="section-desc">
            Positioned off the Purania–Kapoorthala corridor with swift access to Ring Road,
            leading schools, hospitals, and central Lucknow business hubs.
          </p>
        </div>

        <div className="location-grid">
          <div className="map-card">
            <iframe
              title="Aliganj, Lucknow Location Map"
              className="map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.openstreetmap.org/export/embed.html?bbox=80.9220%2C26.8780%2C80.9680%2C26.9120&layer=mapnik&marker=26.8955%2C80.9455"
            />
            <div className="map-address-bar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#23479a" strokeWidth="2" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-11.5a7 7 0 1114 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <span>
                <strong>Site Address:</strong> {PROJECT_INFO.address}
              </span>
            </div>
          </div>

          <div className="landmarks-card">
            <h3>Key Distance &amp; Drive Times</h3>
            <ul className="landmarks-list">
              {LOCATION_LANDMARKS.map((landmark) => (
                <li key={landmark.name} className="landmark-row">
                  <div>
                    <span className="landmark-name">{landmark.name}</span>
                    <span className="landmark-cat">{landmark.category}</span>
                  </div>
                  <div className="landmark-time">
                    <span className="landmark-mins">{landmark.time}</span>
                    <span className="landmark-km">{landmark.distance}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
