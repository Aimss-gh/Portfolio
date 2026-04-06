import { portfolioData } from '../config/portConfig';

const BackgroundWrapper = ({ children }) => {
  const wrapperStyle = {
    minHeight: '100vh',
    margin:0,
    padding:0,
    backgroundImage: `url(${portfolioData.background.image})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: portfolioData.background.attachment,
    backgroundRepeat: 'no-repeat',
    position: 'relative',
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    minHeight: '100%',
    backgroundColor: portfolioData.background.overlay,
    zIndex: 1,
  };

  const contentStyle = {
    position: 'relative',
    zIndex: 2,
    color: portfolioData.background.textColor,
  };

  return (
    <div style={wrapperStyle}>
      <div style={overlayStyle}></div>
      <div style={contentStyle}>
        {children}
      </div>
    </div>
  );
};

export default BackgroundWrapper;