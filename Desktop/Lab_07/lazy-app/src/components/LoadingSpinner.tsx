import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div className="spinner"></div>
      <p style={{ marginTop: '1rem', fontSize: '1.1rem', color: '#666' }}>
        Loading page...
      </p>
    </div>
  );
}

export default LoadingSpinner;

