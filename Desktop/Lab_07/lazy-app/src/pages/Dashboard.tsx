function Dashboard() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Dashboard</h1>
      <p style={{ marginTop: '1rem', color: '#666' }}>
        This is the Dashboard page. It is lazy loaded and only loads when you navigate to it.
      </p>
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        backgroundColor: '#e8f4f8', 
        borderRadius: '8px' 
      }}>
        <h2>Dashboard Content</h2>
        <p>Here you can see your dashboard statistics and information.</p>
      </div>
    </div>
  );
}

export default Dashboard;

