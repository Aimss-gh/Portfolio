import { useState, useEffect } from 'react';
import { portfolioData } from '../config/portConfig';

const AboutMe = () => {
    
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const totalImages = portfolioData.about.carouselImages.length;

  // Auto-advance carousel every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === portfolioData.about.carouselImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, [currentImageIndex]);

  const nextSlide = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === totalImages - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? portfolioData.about.carouselImages.length - 1 : prevIndex - 1
    );
  };

  const sectionStyle = {
    minHeight: '100vh',
    padding: '2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const contentBoxStyle = {
    maxWidth: '1200px',
    width: '100%',
    backgroundColor: 'rgba(0, 122, 167, 0.46)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '3rem',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
    display: 'flex',
    gap: '3rem',
    flexWrap: 'wrap',
  };

  // Left side - Text and Skills
  const leftSectionStyle = {
    flex: '1',
    minWidth: '250px',
  };

  const titleStyle = {
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    marginBottom: '1.5rem',
    color: portfolioData.colors.primary,
    textAlign: 'left',
  };

  const bioStyle = {
    fontSize: '1rem',
    lineHeight: '1.6',
    marginBottom: '1.5rem',
    color: 'white',
    textShadow: '0px 1px 2px rgba(0,0,0,0.5)',
    textAlign: 'left',
    whiteSpace: 'pre-line',
  };

  const skillsTitleStyle = {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    color: '#ddd',
    textAlign: 'left',
    fontWeight: 'bold',
  };

  const skillsContainerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.8rem',
    marginTop: '0.5rem',
  };

  const skillBadgeStyle = {
    backgroundColor: portfolioData.colors.primary,
    color: 'white',
    padding: '0.5rem 1.2rem',
    borderRadius: '25px',
    fontSize: '0.9rem',
    transition: 'transform 0.2s, background-color 0.2s',
    cursor: 'pointer',
  };

  // Right side - Carousel
  const rightSectionStyle = {
    flex: '1',
    minWidth: '300px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  };

  const carouselContainerStyle = {
    position: 'relative',
    width: '100%',
    maxWidth: '400px',
    margin: '0 auto',
  };

  const carouselImageStyle = {
    width: '100%',
    height: '300px',
    objectFit: 'cover',
    borderRadius: '15px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
  };

  const buttonStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(0,0,0,0.5)',
    color: 'white',
    border: 'none',
    padding: '1rem 0.8rem',
    cursor: 'pointer',
    fontSize: '1.2rem',
    borderRadius: '5px',
    transition: 'background-color 0.2s',
  };

  const prevButtonStyle = {
    ...buttonStyle,
    left: '10px',
  };

  const nextButtonStyle = {
    ...buttonStyle,
    right: '10px',
  };

  const dotsContainerStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.5rem',
    marginTop: '1rem',
  };

  const dotStyle = (isActive) => ({
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    backgroundColor: isActive ? portfolioData.colors.primary : 'rgba(255,255,255,0.5)',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  });

  return (
    <section id="about" style={sectionStyle}>
      <div style={contentBoxStyle}>
        <div style={leftSectionStyle}>
          <h2 style={titleStyle}>{portfolioData.about.title}</h2>
          <p style={bioStyle}>{portfolioData.about.bio}</p>
          
          <div style={skillsTitleStyle}>Skills I picked up:</div>
          <div style={skillsContainerStyle}>
            {portfolioData.about.skills.map((skill, index) => (
              <span 
                key={index} 
                style={skillBadgeStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.backgroundColor = '#DAA520';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.backgroundColor = portfolioData.colors.primary;
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div style={rightSectionStyle}>
          <div style={carouselContainerStyle}>
            <img 
              src={portfolioData.about.carouselImages[currentImageIndex]} 
              alt={`Skills ${currentImageIndex + 1}`}
              style={carouselImageStyle}
            />
            <button 
              style={prevButtonStyle} 
              onClick={prevSlide}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.8)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)'}
            >
              ❮
            </button>
            <button 
              style={nextButtonStyle} 
              onClick={nextSlide}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.8)'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)'}
            >
              ❯
            </button>
          </div>
          <div style={dotsContainerStyle}>
            {portfolioData.about.carouselImages.map((_, index) => (
              <div
                key={index}
                style={dotStyle(index === currentImageIndex)}
                onClick={() => setCurrentImageIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;