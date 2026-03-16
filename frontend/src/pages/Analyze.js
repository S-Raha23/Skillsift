import React, { useState } from 'react';
import SkillBar from '../components/SkillBar';

export default function Analyze() {
  const [form, setForm] = useState({ name: '', github: '', leetcode: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!form.github && !form.leetcode) {
      setError('Enter at least a GitHub or LeetCode username');
      return;
    }
    setError('');
    setLoading(true);
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  const inputStyle = {
    width: '100%', padding: '0.65rem 0.9rem', borderRadius: '8px',
    background: '#111118', border: '1px solid #1e1e2e', color: '#e8e8f0',
    fontSize: '0.875rem', outline: 'none', fontFamily: 'DM Sans, sans-serif',
  };

  const labelStyle = { fontSize: '0.75rem', color: '#555', marginBottom: '6px', display: 'block' };

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#e8e8f0', marginBottom: '0.4rem', letterSpacing: '-0.03em' }}>
        Analyze Profile
      </h1>
      <p style={{ color: '#555', fontSize: '0.9rem', marginBottom: '2rem' }}>
        Enter a candidate's public profiles to generate a skill graph
      </p>

      <div style={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={labelStyle}>Full Name</label>
            <input style={inputStyle} placeholder="e.g. Rahul Verma" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label style={labelStyle}>GitHub Username</label>
            <input style={inputStyle} placeholder="e.g. rahulverma_dev" value={form.github}
              onChange={e => setForm({ ...form, github: e.target.value })} />
          </div>
          <div>
            <label style={labelStyle}>LeetCode Username</label>
            <input style={inputStyle} placeholder="e.g. rahul_leet" value={form.leetcode}
              onChange={e => setForm({ ...form, leetcode: e.target.value })} />
          </div>
        </div>

        {error && <div style={{ color: '#f87171', fontSize: '0.8rem', marginTop: '0.75rem' }}>{error}</div>}

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            marginTop: '1.25rem', width: '100%', padding: '0.7rem',
            borderRadius: '8px', border: 'none', background: '#a78bfa',
            color: '#0a0a0f', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer',
            fontFamily: 'Syne, sans-serif', opacity: loading ? 0.6 : 1,
          }}
        >
          {loading ? 'Analyzing...' : 'Analyze Candidate'}
        </button>
      </div>

      {result && (
        <div style={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
            <div>
              <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1.1rem', color: '#e8e8f0' }}>{result.name || 'Candidate'}</div>
              <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '2px' }}>{result.summary}</div>
            </div>
            <div style={{ textAlign: 'center', background: '#1e1e3f', borderRadius: '10px', padding: '8px 14px' }}>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.5rem', color: '#a78bfa' }}>{result.overall_score}</div>
              <div style={{ fontSize: '0.6rem', color: '#555' }}>overall</div>
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ fontSize: '0.72rem', color: '#555', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Skill Graph</div>
            {result.skills.map(s => (
              <SkillBar key={s.skill} skill={s.skill} confidence={s.confidence} source={s.source} />
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ flex: 1, background: '#0a0a0f', borderRadius: '8px', padding: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: '4px' }}>Learning Velocity</div>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.4rem', color: '#6ee7b7' }}>{result.learning_velocity}</div>
              <div style={{ fontSize: '0.6rem', color: '#555' }}>out of 100</div>
            </div>
            <div style={{ flex: 1, background: '#0a0a0f', borderRadius: '8px', padding: '0.75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.65rem', color: '#555', marginBottom: '4px' }}>Skills Detected</div>
              <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.4rem', color: '#fbbf24' }}>{result.skills.length}</div>
              <div style={{ fontSize: '0.6rem', color: '#555' }}>verified</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
