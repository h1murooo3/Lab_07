function Profile() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Profile</h1>
      <p style={{ marginTop: '1rem', color: '#666' }}>
        This is the Profile page. It is lazy loaded and only loads when you navigate to it.
      </p>
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        backgroundColor: '#d4edda', 
        borderRadius: '8px' 
      }}>
        <h2>User Profile</h2>
        <p style={{ marginTop: '1rem' }}>View and edit your profile information here.</p>
      </div>
    </div>
  );
}

export default Profile;

