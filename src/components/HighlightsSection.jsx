import { HIGHLIGHTS, PLOT_CONFIGS } from '../data/projectData';

function HighlightIcon({ id }) {
  switch (id) {
    case 'roads':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 19L9 5M20 19L15 5M12 7v2m0 4v2m0 4v2" />
        </svg>
      );
    case 'security':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v5c0 4.5-3 8.3-7 9-4-.7-7-4.5-7-9V7l7-4z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 12.5l1.8 1.8 3.5-3.8" />
        </svg>
      );
    case 'utilities':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
        </svg>
      );
    case 'park':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 22v-8m0 0c-3.5 0-6-2.5-6-6a6 6 0 0112 0c0 3.5-2.5 6-6 6zm-5 8h10" />
        </svg>
      );
    case 'demarcation':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path strokeLinecap="round" d="M4 12h16M12 4v16" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h7l5 5v11a2 2 0 01-2 2z" />
        </svg>
      );
  }
}

export default function HighlightsSection({ onSelectPlotBudget }) {
  return (
    <section id="highlights" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Project Highlights</span>
          <h2 className="section-title">
            Gated Residential Plotting Built for Immediate Home Construction
          </h2>
          <p className="section-desc">
            Spread across 8.5 acres in Aliganj, Lucknow, Awadh Enclave offers demarcated
            freehold plots with developed blacktop roads, underground utilities, and landscaped
            open greens.
          </p>
        </div>

        <div className="highlights-grid">
          {HIGHLIGHTS.map((item) => (
            <article key={item.id} className="highlight-card">
              <div className="highlight-icon-box">
                <HighlightIcon id={item.id} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <div className="plot-matrix-wrap">
          <div className="plot-matrix-header">
            <div>
              <h3>Plot Configurations &amp; Indicative Pricing</h3>
              <p className="plot-matrix-note">
                Base price ₹3,650 / sq.ft.* · PLC &amp; registry charges extra as applicable
              </p>
            </div>
          </div>

          <table className="plot-table">
            <thead>
              <tr>
                <th>Plot Area</th>
                <th>Dimensions</th>
                <th>Facing Road</th>
                <th>Indicative Price</th>
                <th>Availability</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {PLOT_CONFIGS.map((plot) => (
                <tr key={plot.size}>
                  <td><strong>{plot.size}</strong></td>
                  <td>{plot.dimensions}</td>
                  <td>{plot.roadWidth}</td>
                  <td><strong>{plot.price}</strong></td>
                  <td>
                    <span className={`status-pill ${plot.status === 'Available' ? '' : 'limited'}`}>
                      {plot.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => onSelectPlotBudget(plot.budgetValue)}
                    >
                      Check Availability
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="plot-mobile-cards">
            {PLOT_CONFIGS.map((plot) => (
              <div key={plot.size} className="plot-mobile-card">
                <div className="plot-mobile-top">
                  <strong>{plot.size} ({plot.dimensions})</strong>
                  <span className={`status-pill ${plot.status === 'Available' ? '' : 'limited'}`}>
                    {plot.status}
                  </span>
                </div>
                <div className="plot-mobile-meta">
                  <span>Price: <strong>{plot.price}</strong></span>
                  <span>Frontage: {plot.roadWidth}</span>
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => onSelectPlotBudget(plot.budgetValue)}
                >
                  Check Availability
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
