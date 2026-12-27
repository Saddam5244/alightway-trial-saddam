import { useEffect, useRef, useState } from 'react';
import './App.css';
import EnquirySection from './components/EnquirySection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import GallerySection from './components/GallerySection';
import Hero from './components/Hero';
import HighlightsSection from './components/HighlightsSection';
import LocationSection from './components/LocationSection';
import Navbar from './components/Navbar';
import { logPageVisit } from './utils/visitLogger';

function App() {
  const [selectedBudget, setSelectedBudget] = useState('');
  const nameInputRef = useRef(null);

  useEffect(() => {
    logPageVisit();
  }, []);

  const scrollToEnquiry = (budgetValue = '') => {
    if (typeof budgetValue === 'string' && budgetValue) {
      setSelectedBudget(budgetValue);
    }
    const target = document.getElementById('enquire');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 400);
    }
  };

  return (
    <>
      <Navbar onEnquireClick={() => scrollToEnquiry()} />
      <main>
        <Hero onEnquireClick={() => scrollToEnquiry()} />
        <HighlightsSection onSelectPlotBudget={(budget) => scrollToEnquiry(budget)} />
        <LocationSection />
        <GallerySection />
        <FaqSection />
        <EnquirySection
          budget={selectedBudget}
          onBudgetChange={setSelectedBudget}
          nameInputRef={nameInputRef}
        />
      </main>
      <Footer onEnquireClick={() => scrollToEnquiry()} />
    </>
  );
}

export default App;
