import Spinner from 'react-bootstrap/Spinner';

function MySpinner({color = "black", size = "md"}) {
  return (
    <Spinner animation="border" role="status" size={size} style={{color: color}}>
      <span className="visually-hidden">Loading...</span>
    </Spinner>
  );
}

export default MySpinner;