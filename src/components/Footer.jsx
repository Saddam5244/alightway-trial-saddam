import { PROJECT_INFO } from '../data/projectData';

export default function Footer({ onEnquireClick }) {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-heading">
                {PROJECT_INFO.projectName} · {PROJECT_INFO.locationShort}
              </div>
              <p style={{ lineHeight: 1.6 }}>
                Developed by {PROJECT_INFO.developerName}
                <br />
                {PROJECT_INFO.address}
                <br />
                Ref ID: {PROJECT_INFO.reraPlaceholder}
              </p>
            </div>

            <div>
              <div className="footer-heading">Quick Links</div>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#highlights">Highlights &amp; Pricing</a></li>
                <li><a href="#location">Location &amp; Connectivity</a></li>
                <li><a href="#gallery">Site Gallery</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>

            <div>
              <div className="footer-heading">Contact Sales</div>
              <ul className="footer-links">
                <li>
                  <a href={PROJECT_INFO.phoneHref}>{PROJECT_INFO.phoneDisplay}</a>
                </li>
                <li>
                  <a href={`mailto:${PROJECT_INFO.email}`}>{PROJECT_INFO.email}</a>
                </li>
                <li>
                  <a href="#enquire">Book a Site Visit</a>
                </li>
              </ul>
            </div>
          </div>

          <p className="footer-disclaimer">
            Disclaimer: Project details, plot pricing, dimensions, imagery, and reference IDs shown
            on this landing page are placeholder/indicative data created for demonstration
            purposes. Please verify all legal and allotment specifications on-site before booking.
          </p>
        </div>
      </footer>

      <div className="mobile-sticky-bar" aria-label="Quick actions">
        <a href={PROJECT_INFO.phoneHref} className="btn-outline">
          Call Sales
        </a>
        <button type="button" className="btn-primary" onClick={onEnquireClick}>
          Enquire Now
        </button>
      </div>
    </>
  );
}
