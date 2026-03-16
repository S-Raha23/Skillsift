import React from 'react';

const s = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 2rem', height: '64px',
    borderBottom: '1px solid #1e1e2e',
    background: 'rgba(10,10,15,0.95)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  logo: {
    fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.3rem',
    color: '#a78bfa', cursor: 'pointer', letterSpacing: '-0.02em',
  },
  links: { display: 'flex', gap: '0.25rem' },
  link: (active) => ({
    padding: '0.4rem 1rem', borderRadius: '8px', cursor: 'pointer',
    fontSize: '0.875rem', fontWeight: '500', border: 'none',
    background: active ? '#1e1e3f' : 'transparent',
    color: active ? '#a78bfa' : '#888',
    transition: 'all 0.15s',
  }),
};

export default function Navbar({ page, navigate }) {
  return (
    <nav style={s.nav}>
      <div style={s.logo} onClick={() => navigate('home')}>SkillSift</div>
      <div style={s.links}>
        <button style={s.link(page === 'home')} onClick={() => navigate('home')}>Dashboard</button>
        <button style={s.link(page === 'matcher')} onClick={() => navigate('matcher')}>Job Matcher</button>
        <button style={s.link(page === 'analyze')} onClick={() => navigate('analyze')}>Analyze Profile</button>
      </div>
    </nav>
  );
}
