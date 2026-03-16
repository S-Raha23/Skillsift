import React from 'react';

export default function CandidateCard({ candidate, matchScore, matchedRequired, missingSkills, navigate }) {
  const velocity = candidate.learning_velocity;
  const velocityColor = velocity >= 85 ? '#6ee7b7' : velocity >= 70 ? '#fbbf24' : '#f87171';

  return (
    <div
      onClick={() => navigate('candidate', candidate)}
      style={{
        background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px',
        padding: '1.25rem', cursor: 'pointer', transition: 'border-color 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = '#a78bfa55'}
      onMouseLeave={e => e.currentTarget.style.borderColor = '#1e1e2e'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#e8e8f0' }}>
            {candidate.name}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '2px' }}>{candidate.college}</div>
        </div>
        {matchScore !== undefined && (
          <div style={{
            background: '#1e1e3f', borderRadius: '8px', padding: '4px 10px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.1rem', color: '#a78bfa' }}>{matchScore}%</div>
            <div style={{ fontSize: '0.6rem', color: '#666' }}>match</div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        {candidate.skills.slice(0, 3).map(s => (
          <span key={s.skill} style={{
            fontSize: '0.7rem', padding: '3px 8px', borderRadius: '6px',
            background: '#1e1e2e', color: '#a78bfa', border: '1px solid #2a2a4f',
          }}>{s.skill}</span>
        ))}
        {candidate.skills.length > 3 && (
          <span style={{ fontSize: '0.7rem', color: '#555', padding: '3px 0' }}>+{candidate.skills.length - 3} more</span>
        )}
      </div>

      {matchedRequired && matchedRequired.length > 0 && (
        <div style={{ fontSize: '0.72rem', color: '#6ee7b7', marginBottom: '4px' }}>
          ✓ {matchedRequired.join(', ')}
        </div>
      )}
      {missingSkills && missingSkills.length > 0 && (
        <div style={{ fontSize: '0.72rem', color: '#f87171' }}>
          ✗ Missing: {missingSkills.join(', ')}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #1e1e2e' }}>
        <div style={{ fontSize: '0.72rem', color: '#555' }}>
          {candidate.github_repos} repos · {candidate.leetcode_solved} solved
        </div>
        <div style={{ fontSize: '0.72rem', color: velocityColor, fontWeight: 600 }}>
          ⚡ {velocity}/100 velocity
        </div>
      </div>
    </div>
  );
}
