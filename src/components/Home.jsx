import { portfolioData } from '../config/portConfig';
import {TypeAnimation} from 'react-type-animation';

const Home = () => {
  const sectionStyle = {
    minHeight: '100vh',
    padding: '2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  // The main content box
  const contentBoxStyle = {
    maxWidth: '900px',
    width: '100%',
    backgroundColor: 'rgba(0, 122, 167, 0.46)', // Dark semi-transparent background
    backdropFilter: 'blur(10px)', // Blur effect
    borderRadius: '20px',
    padding: '3rem',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
  };


  const flexContainerStyle = {
    display: 'flex',
    gap: '3rem',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'center',
  };

  // Photo container
  const photoContainerStyle = {
    flex: '1',
    minWidth: '200px',
    textAlign: 'center',
  };

  const photoStyle = {
    width: '100%',
    maxWidth: '250px',
    height: 'auto',
    borderRadius: '50%', // Makes it circular
    objectFit: 'cover',
    border: '4px solid white',
    boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
  };


  const textContainerStyle = {
    flex: '2',
    minWidth: '250px',
  };

  const greetingStyle = {
    fontSize: 'clamp(1.5rem, 4vw, 2rem)',
    color: 'white',
    marginBottom: '0.5rem',
    whiteSpace: 'pre-line',
    letterSpacing: '3px'
  };

  const nameStyle = {
    fontSize: 'clamp(2rem, 6vw, 3.5rem)',
    color: '#ddd',
    marginBottom: '1rem',
    fontWeight: 'bold',
    letterSpacing: '-2px'
  };

  const subtitleStyle = {
    fontSize: 'clamp(1rem, 3vw, 1.3rem)',
    color: '#DAA520',
    marginBottom: '1rem',
    letterSpacing: '3px'
  };

  const descriptionStyle = {
    fontSize: '1rem',
    color: '#ccc',
    lineHeight: '1.6',
  };

  return (
    <section id="home" style={sectionStyle}>
      <div style={contentBoxStyle}>
        <div style={flexContainerStyle}>
          
          <div style={photoContainerStyle}>
            <img 
              src="./pfp.jpg"  // my pfp
              alt={portfolioData.name}
              style={photoStyle}
            />
          </div>

          {/* Text Section */}
          <div style={textContainerStyle}>
            <p style={greetingStyle}>{portfolioData.home.greeting}</p>
            <h1 style={nameStyle}>{portfolioData.name}</h1>
            <h2 style={subtitleStyle}>
                <TypeAnimation sequence = {[
                    'BSIT 2ND YEAR...',
                    2000,
                    'EXPLORING TECH...',
                    2000,
                    'BUILDING ALONG THE WAY...',
                    2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                style={{ display: 'block', marginTop: '10px'}}
                />
            </h2>
            <p style={descriptionStyle}>{portfolioData.home.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;