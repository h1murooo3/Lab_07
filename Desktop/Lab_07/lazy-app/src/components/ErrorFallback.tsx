function ErrorFallback() {
  return (
    <div style={{
      textAlign: 'center',
      padding: '3rem',
      maxWidth: '600px',
      margin: '2rem auto',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ color: '#e74c3c', marginBottom: '1rem' }}>
        Something went wrong
      </h2>
      <p style={{ color: '#666', marginBottom: '1.5rem' }}>
        An error occurred while loading the page. Please try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        style={{
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          backgroundColor: '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginRight: '1rem'
        }}
      >
        Reload Page
      </button>
    </div>
  );
}

export default ErrorFallback;

