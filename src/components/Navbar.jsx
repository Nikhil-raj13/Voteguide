import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Vote, Calendar, MessageSquare, Award, Lightbulb } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Assistant', icon: <MessageSquare size={18} /> },
    { path: '/timeline', label: 'Timeline', icon: <Calendar size={18} /> },
    { path: '/tips', label: 'Tips', icon: <Lightbulb size={18} /> },
    { path: '/quiz', label: 'Quiz', icon: <Award size={18} /> }
  ];

  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '1rem 0'
    }}>
      <div className="container flex items-center justify-between">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--accent-primary)', fontWeight: 'bold', fontSize: '1.25rem' }}>
          <Vote size={24} />
          VoteGuide
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {navItems.map(item => (
              <Link 
                key={item.path}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  textDecoration: 'none',
                  color: location.pathname === item.path ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  fontWeight: location.pathname === item.path ? 600 : 500,
                  transition: 'color 0.2s'
                }}
              >
                {item.icon}
                <span className="nav-label">{item.label}</span>
              </Link>
            ))}
          </div>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-color)' }}></div>
          <ThemeToggle />
        </div>
      </div>
      <style>{`
        @media (max-width: 600px) {
          .nav-label { display: none; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
