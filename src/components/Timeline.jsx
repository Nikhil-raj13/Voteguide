import React from 'react';
import { CalendarDays, AlertCircle } from 'lucide-react';

const Timeline = () => {
  const timelineEvents = [
    {
      date: 'March 15, 2026',
      title: 'Voter Registration Opens',
      description: 'Start of the registration period for new voters.',
      status: 'past'
    },
    {
      date: 'April 30, 2026',
      title: 'Registration Deadline',
      description: 'Last day to submit voter registration forms.',
      status: 'active',
      reminder: 'Registration closes in 5 days!'
    },
    {
      date: 'May 15, 2026',
      title: 'Polling Station Details Available',
      description: 'Check your designated polling booth online.',
      status: 'upcoming'
    },
    {
      date: 'June 1, 2026',
      title: 'Election Day',
      description: 'Cast your vote at your designated polling station (7 AM - 6 PM).',
      status: 'upcoming'
    },
    {
      date: 'June 4, 2026',
      title: 'Results Declared',
      description: 'Counting of votes and declaration of results.',
      status: 'upcoming'
    }
  ];

  return (
    <div className="glass animate-fade-in" style={{
      maxWidth: '800px',
      margin: '2rem auto',
      padding: '2rem',
      borderRadius: '1rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <CalendarDays size={28} color="var(--accent-primary)" />
        <h2>Election Timeline 2026</h2>
      </div>

      <div style={{ position: 'relative', paddingLeft: '2rem' }}>
        {/* Vertical Line */}
        <div style={{
          position: 'absolute',
          left: '15px',
          top: '10px',
          bottom: '10px',
          width: '2px',
          backgroundColor: 'var(--border-color)',
          zIndex: 1
        }}></div>

        {timelineEvents.map((event, index) => {
          let borderColor = 'var(--border-color)';
          if (event.status === 'past') borderColor = 'var(--success)';
          if (event.status === 'active') borderColor = 'var(--accent-primary)';

          let dotBg = 'var(--bg-primary)';
          if (event.status === 'past') dotBg = 'var(--success)';
          if (event.status === 'active') dotBg = 'var(--accent-primary)';

          return (
            <div key={index} style={{
              position: 'relative',
              marginBottom: index === timelineEvents.length - 1 ? 0 : '2.5rem',
              zIndex: 2
            }}>
              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: '-2rem',
                top: '5px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: dotBg,
                border: "2px solid " + borderColor,
                boxShadow: event.status === 'active' ? 'var(--shadow-glow)' : 'none'
              }}></div>

              <div style={{
                backgroundColor: 'var(--bg-secondary)',
                padding: '1.5rem',
                borderRadius: '0.5rem',
                border: "1px solid " + (event.status === 'active' ? 'var(--accent-primary)' : 'var(--border-color)')
              }}>
                <span style={{ 
                  fontSize: '0.875rem', 
                  color: event.status === 'active' ? 'var(--accent-primary)' : 'var(--text-muted)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {event.date}
                </span>
                <h3 style={{ margin: '0.5rem 0' }}>{event.title}</h3>
                <p style={{ margin: 0 }}>{event.description}</p>
                
                {event.reminder && (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginTop: '1rem',
                    padding: '0.75rem',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    color: 'var(--warning)',
                    borderRadius: '0.25rem',
                    fontSize: '0.9rem',
                    fontWeight: 500
                  }}>
                    <AlertCircle size={18} />
                    {event.reminder}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
