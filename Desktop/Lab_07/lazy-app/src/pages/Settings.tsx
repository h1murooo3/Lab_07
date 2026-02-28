function Settings() {
  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Settings</h1>
      <p style={{ marginTop: '1rem', color: '#666' }}>
        This is the Settings page. It is lazy loaded and only loads when you navigate to it.
      </p>
      <div style={{ 
        marginTop: '2rem', 
        padding: '1.5rem', 
        backgroundColor: '#fff3cd', 
        borderRadius: '8px' 
      }}>
        <h2>Settings Options</h2>
        <ul style={{ marginTop: '1rem', paddingLeft: '2rem' }}>
          <li>Account Settings</li>
          <li>Privacy Settings</li>
          <li>Notification Preferences</li>
        </ul>
      </div>
    </div>
  );
}

export default Settings;

