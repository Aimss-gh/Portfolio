import { useRef } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AboutMe from './components/About';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import BackgroundWrapper from './components/BackgroundWrapper'; // Import this
import './styles.css';

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const portfolioRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <BackgroundWrapper> {/* Wrap everything */}
      <Navbar 
        scrollToSection={scrollToSection}
        homeRef={homeRef}
        aboutRef={aboutRef}
        portfolioRef={portfolioRef}
        contactRef={contactRef}
      />
      
      <div ref={homeRef}><Home /></div>
      <div ref={aboutRef}><AboutMe /></div>
      <div ref={portfolioRef}><Portfolio /></div>
      <div ref={contactRef}><Contact /></div>
    </BackgroundWrapper>
  );
}

export default App;