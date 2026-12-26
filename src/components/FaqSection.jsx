import { useState } from 'react';
import { FAQ_ITEMS } from '../data/projectData';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section section-surface">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Frequently Asked Questions</span>
          <h2 className="section-title">
            Answers for Homebuyers &amp; Plot Investors
          </h2>
          <p className="section-desc">
            Key details covering plot dimensions, pricing, bank financing, possession timeline,
            and guided site visits in Aliganj.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.question}</span>
                  <svg
                    className={`faq-chevron ${isOpen ? 'open' : ''}`}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {isOpen && <div className="faq-panel">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
