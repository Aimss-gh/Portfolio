import { portfolioData } from '../config/portConfig';

const Contact = () => {
  const sectionStyle = {
    minHeight: '100vh',
    padding: '2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const contentBoxStyle = {
    maxWidth: '600px',
    width: '100%',
    backgroundColor: '#007BA7',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '3rem',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
    textAlign: 'center',
  };

  const titleStyle = {
    fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
    marginBottom: '2rem',
    color: portfolioData.colors.primary,
  };

  const messageStyle = {
    fontSize: '1.1rem',
    marginBottom: '2rem',
    color: 'white',
    lineHeight: '1.6',
  };

  const emailButtonStyle = {
    backgroundColor: portfolioData.colors.primary,
    color: 'white',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '10px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    marginBottom: '2rem',
    transition: 'transform 0.2s, background-color 0.2s',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.8rem',
    textDecoration: 'none',
  };

  const socialLinksStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
    marginTop: '1rem',
    flexWrap: 'wrap',
  };

  const socialButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.8rem',
    padding: '0.8rem 1.5rem',
    backgroundColor: '#333',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '10px',
    transition: 'transform 0.2s, background-color 0.2s',
    fontSize: '1rem',
  };

  const getSocialLogo = (platform) => {
    switch(platform) {
      case 'github': return './gh.png';
      case 'facebook': return './fb.png';
      case 'instagram': return './ig.png';
      default: return '';
    }
  };

  return (
    <section id="contact" style={sectionStyle}>
      <div style={contentBoxStyle}>
        <h2 style={titleStyle}>{portfolioData.contact.title}</h2>
        <p style={messageStyle}>{portfolioData.contact.message}</p>
        
        <a 
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${portfolioData.email}`}
          target="_blank"
          rel="noopener noreferrer"
          style={emailButtonStyle}
          onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.05)';
          e.currentTarget.style.backgroundColor = '#DAA520';
            }}
          onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.backgroundColor = portfolioData.colors.primary;
          }}>
              apinesaimss@gmail.com
                </a>

        <div style={socialLinksStyle}>
          {portfolioData.contact.socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              style={socialButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.backgroundColor = social.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.backgroundColor = '#333';
              }}
            >
              <img 
                src={getSocialLogo(social.platform)} 
                alt={social.platform}
                style={{ width: '20px', height: '20px' }}
              />
              {social.platform.charAt(0).toUpperCase() + social.platform.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;