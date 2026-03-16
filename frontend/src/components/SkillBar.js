import React from 'react';

const sourceColors = {
  GitHub: '#6ee7b7',
  LeetCode: '#fbbf24',
  Kaggle: '#60a5fa',
  default: '#a78bfa',
};

export default function SkillBar({ skill, confidence, source }) {
  const color = sourceColors[source] || sourceColors.default;
  const pct = Math.round(confidence * 100);

  return (
    <div style={{ marginBottom: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '0.8rem', color: '#ccc' }}>{skill}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontSize: '0.65rem', padding: '1px 6px', borderRadius: '4px',
            background: color + '22', color: color, fontWeight: 500,
          }}>{source}</span>
          <span style={{ fontSize: '0.8rem', color: color, fontWeight: 600 }}>{pct}%</span>
        </div>
      </div>
      <div style={{ height: '4px', background: '#1e1e2e', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`, background: color,
          borderRadius: '2px', transition: 'width 0.6s ease',
        }} />
      </div>
    </div>
  );
}
