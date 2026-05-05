import Spinner from 'react-bootstrap/Spinner';

const Loader = () => {
  return (
    <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
      {/* The 'variant="primary"' makes it use your TechHub blue! */}
      <Spinner animation="border" variant="primary" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
};

export default Loader;