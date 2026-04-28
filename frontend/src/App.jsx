import React, { useState } from 'react';
import InteractionForm from './components/InteractionForm';
import ChatAssistant from './components/ChatAssistant';
import { Activity, LayoutDashboard, Rocket, Zap, Bell, User as UserIcon, Sparkles } from 'lucide-react';
import HeroOrbitDeck from './components/ui/hero-modern';

function App() {
  const [view, setView] = useState('landing'); // 'landing' or 'dashboard'

  if (view === 'landing') {
    return (
      <>
        <div className="bg-mesh" />
        <div className="bg-grid" />
        <div className="landing-wrapper">
          <HeroOrbitDeck onLaunch={() => setView('dashboard')} />
        </div>
      </>
    );
  }

  return (
    <div className="app-container">
      <div className="bg-mesh" />
      <div className="bg-grid" />

      {/* Luxury Nav */}
      <nav className="nav-header">
        <div className="logo-container" onClick={() => setView('landing')} style={{ cursor: 'pointer' }}>
          <div className="logo-icon">
            <Activity color="white" />
          </div>
          <span className="logo-text">MEDCRM <span style={{ color: '#6366f1' }}>AI</span></span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <button 
            onClick={() => setView('landing')}
            className="secondary-button"
            style={{ padding: '8px 16px', fontSize: '0.8rem' }}
          >
            <LayoutDashboard size={16} style={{ marginRight: '8px' }} /> Return to Base
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#6366f1', textTransform: 'uppercase' }}>Active Agent</div>
              <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>Dr. Analytics</div>
            </div>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#1e293b', display: 'flex', alignItems: 'center', justify_content: 'center' }}>
              <UserIcon size={20} color="#6366f1" />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Experience */}
      <main className="dashboard-main animate-reveal">
        <section className="form-section">
          <div className="section-title">
            <h2>Log HCP Interaction</h2>
            <p>Deploying neural-assisted data logging for clinical professionals.</p>
          </div>
          <InteractionForm />
        </section>

        <section className="chat-section">
          <ChatAssistant />
        </section>
      </main>
    </div>
  );
}

export default App;
