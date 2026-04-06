import { useState } from 'react';

const Navbar = ({ scrollToSection, homeRef, aboutRef, portfolioRef, contactRef, activeSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredButton, setHoveredButton] = useState(null);

  const navStyle = {
    position: 'sticky',
    top: 0,
    backgroundColor: 'rgba(0, 122, 167, 0.46)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    padding: '1rem',
    zIndex: 100,
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  };

  const logoStyle = {
    background: 'none',
    border: 'none',
    outline: 'none',
    fontSize: '2rem',      // Make it bigger
    fontWeight: '500',       // Extra bold
    color: '#DAA520',        // Pure white to stand out
    letterSpacing: '0px',    // Space out the letters for a "modern" feel
    cursor: 'pointer',
    fontFamily: 'sans-serif' // Or a specific brand font
  };

  const hamburgerStyle = {
    display: 'none',
    fontSize: '1.8rem',
    background: 'none',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    padding: '0.5rem',
  };

  const menuStyle = {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  };

  const mobileMenuStyle = {
    ...menuStyle,
    flexDirection: 'column',
    width: '100%',
    marginTop: '1rem',
  };

  const getButtonStyle = (buttonId) => {
   const isThisButtonHovered = hoveredButton === buttonId;

   return {
    backgroundColor: isThisButtonHovered ? '#DAA520' : 'transparent',
    color: isThisButtonHovered ? '#000000' : 'white',
    border: '2px solid #ddd',
    padding: '8px 20px',
    cursor: 'pointer',
    borderRadius: '25px',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    outline: 'none'
  }
}
  

  const mediaQueryStyles = `
    @media (max-width: 768px) {
      .hamburger { display: block !important; }
      .menu { display: none !important; }
      .menu.open { display: flex !important; }
    }
  `;

  return (
    <>
      <style>{mediaQueryStyles}</style>
      <nav style={navStyle}>
        <div style={containerStyle}>
          {/* Logo Image Button */}
          <button 
            style={logoStyle}
            onClick={() => scrollToSection(homeRef)}
          >
            <div style={logoStyle}>
            AC<span style={{color: '#007BA7'}}>.</span>
            </div>
          </button>

          <button 
            className="hamburger"
            style={hamburgerStyle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>

          <div 
            className={`menu ${isMenuOpen ? 'open' : ''}`}
            style={isMenuOpen ? mobileMenuStyle : menuStyle}
          >
          <button 
            style={getButtonStyle('about')}
            onClick={() => {
              scrollToSection(aboutRef);
              setIsMenuOpen(false);
            }}

            onMouseEnter={() => setHoveredButton('about')}
            onMouseLeave={() => setHoveredButton(null)}
          >
            About Me
          </button>
            <button 
              style={getButtonStyle('projects')} 
              onClick={() => {
                scrollToSection(portfolioRef);
                setIsMenuOpen(false);
              }}

              onMouseEnter={() => setHoveredButton('projects')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              Projects
            </button>
            <button 
              style={getButtonStyle('contact')} 
              onClick={() => {
                scrollToSection(contactRef);
                setIsMenuOpen(false);
              }}

              onMouseEnter={() => setHoveredButton('contact')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              Contact
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;