import React, { useEffect, useState } from 'react';
import CandidateCard from '../components/CandidateCard';

export default function Home({ navigate }) {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/candidates')
      .then(r => r.json())
      .then(d => { setCandidates(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const stats = [
    { label: 'Total Candidates', value: candidates.length },
    { label: 'Avg Velocity', value: candidates.length ? Math.round(candidates.reduce((a, c) => a + c.learning_velocity, 0) / candidates.length) : 0 },
    { label: 'High Potential', value: candidates.filter(c => c.learning_velocity >= 85).length },
    { label: 'Avg Score', value: candidates.length ? Math.round(candidates.reduce((a, c) => a + c.overall_score, 0) / candidates.length) : 0 },
  ];

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#e8e8f0', letterSpacing: '-0.03em' }}>
          Candidate Dashboard
        </h1>
        <p style={{ color: '#555', marginTop: '4px', fontSize: '0.9rem' }}>
          Real skills. Real signals. No resume noise.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '2rem' }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '1rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#555', marginBottom: '4px' }}>{s.label}</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', color: '#a78bfa' }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', color: '#888' }}>All Candidates</h2>
        <button
          onClick={() => navigate('matcher')}
          style={{
            padding: '0.5rem 1.25rem', borderRadius: '8px', border: '1px solid #a78bfa',
            background: 'transparent', color: '#a78bfa', fontSize: '0.8rem', cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          Match to a Job →
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', color: '#555', padding: '3rem' }}>Loading...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '12px' }}>
          {candidates.map(c => (
            <CandidateCard key={c.id} candidate={c} navigate={navigate} />
          ))}
        </div>
      )}
    </div>
  );
}
