import { portfolioData } from '../config/portConfig';

const Portfolio = () => {
  const sectionStyle = {
    minHeight: '100vh',
    padding: '2rem',
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const projectsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
    marginTop: '2rem',
  };

  const cardStyle = {
    backgroundColor: 'rgb(0, 122, 167)',
    borderRadius: '10px',
    padding: '1.5rem',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s, box-shadow 0.3s',
  };

  const imageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '8px',
    marginBottom: '1rem',
  };

  const buttonStyle = {
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '0.5rem',
    textDecoration: 'none',
    display: 'inline-block',
    fontSize: '0.9rem',
    transition: 'transform 0.2s, background-color 0.2s',
  };

  const handleCardHover = (e, isEntering) => {
    if (isEntering) {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
    } else {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
  };

  const handleButtonHover = (e, isEntering, originalColor, hoverColor) => {
    if (isEntering) {
      e.currentTarget.style.transform = 'scale(1.05)';
      e.currentTarget.style.backgroundColor = hoverColor;
    } else {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.backgroundColor = originalColor;
    }
  };

  return (
    <section id="portfolio" style={sectionStyle}>
      <div style={containerStyle}>
        <h2 style={{ textAlign: 'center', color: 'white', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)' }}>
          {portfolioData.portfolio.title}
        </h2>
        <div style={projectsGridStyle}>
          {portfolioData.portfolio.projects.map((project) => (
            <div 
              key={project.id} 
              style={cardStyle}
              onMouseEnter={(e) => handleCardHover(e, true)}
              onMouseLeave={(e) => handleCardHover(e, false)}
            >
              {/* Image - only shows if exists */}
              {project.image && (
                <img 
                  src={project.image} 
                  alt={project.name}
                  style={imageStyle}
                />
              )}
              
              <h3 style={{ color: '#333' }}>{project.name}</h3>
              <p style={{ color: '#ddd' }}>{project.description}</p>
              
              <div style={{ marginTop: '1rem' }}>
                {project.technologies.map((tech, i) => (
                  <span key={i} style={{
                    display: 'inline-block',
                    background: '#ddd',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '3px',
                    fontSize: '0.8rem',
                    marginRight: '0.3rem',
                    marginBottom: '0.3rem',
                    color: '#333'
                  }}>{tech}</span>
                ))}
              </div>
              
              <div style={{ marginTop: '1rem' }}>
                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{...buttonStyle, backgroundColor: '#333'}}
                    onMouseEnter={(e) => handleButtonHover(e, true, '#333', '#B20000')}
                    onMouseLeave={(e) => handleButtonHover(e, false, '#333', '#B20000')}
                  >
                    GitHub
                  </a>
                )}
                {project.liveDemo && (
                  <a 
                    href={project.liveDemo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{...buttonStyle, backgroundColor: '#DAA520'}}
                    onMouseEnter={(e) => handleButtonHover(e, true, '#DAA520', '#B20000')}
                    onMouseLeave={(e) => handleButtonHover(e, false, '#DAA520', '#B20000')}
                  >
                    ↗ Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;