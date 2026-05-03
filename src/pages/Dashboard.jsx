import React, { useState, useEffect } from 'react';
import ChatInterface from '../components/ChatInterface';
import { ArrowRight, X, Sparkles, Star } from 'lucide-react';

const Dashboard = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  // Close welcome modal automatically after 5 seconds if not closed
  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container main-content" style={{ padding: '0 1.5rem 3rem 1.5rem', position: 'relative' }}>
      
      {/* Background Particles */}
      <div className="particle" style={{ width: '300px', height: '300px', top: '10%', left: '-10%' }}></div>
      <div className="particle" style={{ width: '400px', height: '400px', top: '40%', right: '-15%', animationDelay: '2s' }}></div>
      <div className="particle" style={{ width: '200px', height: '200px', bottom: '10%', left: '20%', animationDelay: '4s' }}></div>

      {/* Welcome Popup (One-time load) */}
      {showWelcome && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(10px)',
          zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center',
          animation: 'fadeIn 0.5s ease'
        }}>
          <div className="animate-scale-in glass" style={{
            padding: '3rem', maxWidth: '500px', textAlign: 'center', position: 'relative',
            boxShadow: '0 0 50px rgba(99, 102, 241, 0.4)', borderRadius: '2rem'
          }}>
            <button onClick={() => setShowWelcome(false)} style={{
              position: 'absolute', top: '15px', right: '15px', background: 'transparent',
              border: 'none', color: 'var(--text-muted)', cursor: 'pointer'
            }}><X size={24} /></button>
            <Sparkles size={48} color="var(--accent-primary)" style={{ marginBottom: '1.5rem', animation: 'pulse-glow 2s infinite' }} />
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', background: 'linear-gradient(to right, #4f46e5, #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
              Welcome to VoteGuide
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem' }}>
              Your smart, interactive companion for the upcoming elections. Ready to get started?
            </p>
            <button onClick={() => setShowWelcome(false)} className="btn btn-primary hover-glow w-full" style={{ padding: '1rem' }}>
              Let's Go! 🚀
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="animate-fade-in" style={{ 
        minHeight: '85vh', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center',
        textAlign: 'center',
        padding: '2rem 0',
        position: 'relative',
        zIndex: 10
      }}>
        <div className="animate-float" style={{
          padding: '0.6rem 1.5rem',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--accent-light)',
          color: 'var(--accent-primary)',
          borderRadius: '3rem',
          fontSize: '0.9rem',
          fontWeight: 600,
          marginBottom: '2.5rem',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          boxShadow: '0 4px 15px rgba(0,0,0,0.1), inset 0 0 10px var(--accent-light)'
        }}>
          <Star size={16} fill="var(--warning)" color="var(--warning)" /> Officially Ready for 2026 Elections
        </div>
        
        <h1 className="animate-slide-right" style={{ 
          fontSize: 'clamp(2.5rem, 6vw, 5.5rem)', 
          marginBottom: '1.5rem',
          maxWidth: '1000px',
          lineHeight: '1.1',
          textShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          Demystifying the <span className="text-gradient">Voting Process</span> for Every Citizen
        </h1>
        
        <p className="animate-fade-in delay-200" style={{ 
          fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', 
          maxWidth: '650px', 
          marginBottom: '3.5rem',
          color: 'var(--text-secondary)',
          lineHeight: '1.8'
        }}>
          From registration deadlines to understanding your local ballot, VoteGuide is here to ensure your voice is heard loud and clear.
        </p>

        <div className="animate-scale-in delay-300" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={() => setIsChatOpen(true)} className="btn btn-primary hover-glow hover-lift" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', borderRadius: '3rem' }}>
            Open Assistant <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Chat Assistant Modal Popup */}
      {isChatOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(15px)',
          zIndex: 100, display: 'flex', justifyContent: 'center', alignItems: 'center',
          animation: 'fadeIn 0.3s ease'
        }}>
          <div style={{
            width: '100%', maxWidth: '800px', position: 'relative',
            animation: 'scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)', padding: '1rem'
          }}>
            <button onClick={() => setIsChatOpen(false)} style={{
              position: 'absolute', top: '-15px', right: '0', zIndex: 110,
              backgroundColor: 'var(--bg-card)', border: '2px solid var(--border-color)',
              borderRadius: '50%', padding: '0.6rem', cursor: 'pointer', color: 'var(--text-primary)',
              boxShadow: '0 0 20px rgba(0,0,0,0.2)', transition: 'all 0.3s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'rotate(90deg)'; e.currentTarget.style.color = 'var(--danger)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'rotate(0deg)'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
              <X size={24} />
            </button>
            
            <div style={{
              boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.3)',
              borderRadius: '1.5rem', overflow: 'hidden'
            }}>
              <ChatInterface />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
