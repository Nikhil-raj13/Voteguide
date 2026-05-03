import React from 'react';
import Timeline from '../components/Timeline';

const TimelinePage = () => {
  return (
    <div className="container main-content" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1>Important Dates & Deadlines</h1>
        <p>Keep track of the election schedule so you never miss a deadline.</p>
      </div>
      <Timeline />
    </div>
  );
};

export default TimelinePage;
