import React from 'react';
import { Lightbulb, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const TipsPage = () => {
  const tips = [
    {
      title: 'Verify Your Registration Early',
      description: 'Do not wait until election week! Check your name on the electoral roll at least a month before polling day on the official ECI portal.',
      icon: <CheckCircle2 size={24} className="text-success" />,
      color: 'var(--success)'
    },
    {
      title: 'Know Your Candidates',
      description: 'Look beyond the party symbols. Read the manifestos, check the criminal records (if any), and understand the educational background of your local candidates using the KYC (Know Your Candidate) App.',
      icon: <Lightbulb size={24} className="text-warning" />,
      color: 'var(--warning)'
    },
    {
      title: 'Bring Valid Identification',
      description: 'Even if you have your Voter Slip, always carry an official photo ID (like Aadhaar, PAN, Passport, or Driving License) to the polling booth to avoid being turned away.',
      icon: <Info size={24} className="text-accent" />,
      color: 'var(--accent-primary)'
    },
    {
      title: 'Report Violations Promptly',
      description: 'If you witness bribing, intimidation, or distribution of liquor/money during the silence period, use the cVIGIL app to anonymously report it directly to the Election Commission.',
      icon: <AlertTriangle size={24} className="text-danger" />,
      color: 'var(--danger)'
    }
  ];

  return (
    <div className="container main-content animate-fade-in" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1>Smart Voter Tips</h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Follow these essential guidelines to ensure your voting experience is smooth, informed, and impactful.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        maxWidth: '1000px',
        margin: '0 auto'
      }}>
        {tips.map((tip, index) => (
          <div key={index} className="glass hover-lift animate-fade-in" style={{
            padding: '2.5rem',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'default',
            animationDelay: (index * 150) + 'ms'
          }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              backgroundColor: tip.color + '20', // 20 is approx 12% opacity in hex
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '1.5rem',
              color: tip.color
            }}>
              {tip.icon}
            </div>
            
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{tip.title}</h3>
            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {tip.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TipsPage;
