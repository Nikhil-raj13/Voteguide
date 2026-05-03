import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      padding: '2rem 0',
      borderTop: '1px solid var(--border-color)',
      marginTop: 'auto',
      backgroundColor: 'var(--bg-secondary)',
      textAlign: 'center'
    }}>
      <div className="container">
        <p style={{ marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>VoteGuide - Election Guide Assistant</p>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          Empowering citizens through accessible election information.
        </p>
        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px dashed var(--border-color)', fontSize: '0.875rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>Developed by: </span>
          <span style={{ color: 'var(--accent-primary)', fontWeight: 500 }}>Nikhil</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
