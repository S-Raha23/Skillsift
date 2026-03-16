import React from 'react';
import SkillBar from '../components/SkillBar';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';

export default function CandidateDetail({ candidate, navigate }) {
  if (!candidate) return (
    <div style={{ textAlign: 'center', padding: '4rem', color: '#555' }}>
      No candidate selected. <button onClick={() => navigate('home')} style={{ color: '#a78bfa', background: 'none', border: 'none', cursor: 'pointer' }}>Go back</button>
    </div>
  );

  const radarData = candidate.skills.map(s => ({
    subject: s.skill,
    value: Math.round(s.confidence * 100),
  }));

  const velocityColor = candidate.learning_velocity >= 85 ? '#6ee7b7' : candidate.learning_velocity >= 70 ? '#fbbf24' : '#f87171';

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <button
        onClick={() => navigate('home')}
        style={{ background: 'none', border: 'none', color: '#555', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '4px' }}
      >
        ← Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.5rem', color: '#e8e8f0', letterSpacing: '-0.02em' }}>{candidate.name}</div>
          <div style={{ fontSize: '0.8rem', color: '#a78bfa', marginTop: '4px' }}>{candidate.college}</div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '1.25rem' }}>
            {[
              { label: 'Overall Score', value: candidate.overall_score, color: '#a78bfa' },
              { label: 'Learning Velocity', value: candidate.learning_velocity, color: velocityColor },
              { label: 'GitHub Repos', value: candidate.github_repos, color: '#6ee7b7' },
              { label: 'LeetCode Solved', value: candidate.leetcode_solved, color: '#fbbf24' },
            ].map(stat => (
              <div key={stat.label} style={{ background: '#0a0a0f', borderRadius: '8px', padding: '0.75rem' }}>
                <div style={{ fontSize: '0.65rem', color: '#444', marginBottom: '2px' }}>{stat.label}</div>
                <div style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '1.3rem', color: stat.color }}>{stat.value}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1rem' }}>
            <div style={{ fontSize: '0.7rem', color: '#555', marginBottom: '6px' }}>Top Languages</div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {candidate.top_languages.map(l => (
                <span key={l} style={{ fontSize: '0.72rem', padding: '3px 10px', borderRadius: '6px', background: '#1e1e3f', color: '#a78bfa', border: '1px solid #2a2a4f' }}>{l}</span>
              ))}
            </div>
          </div>

          {candidate.kaggle_rank && (
            <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: '#60a5fa' }}>
              Kaggle: {candidate.kaggle_rank}
            </div>
          )}

          <div style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: '#555' }}>
            {candidate.commits_last_90_days} commits in last 90 days
          </div>
        </div>

        <div style={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ fontSize: '0.72rem', color: '#555', marginBottom: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Skill Radar</div>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#1e1e2e" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#555', fontSize: 10 }} />
              <Radar dataKey="value" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.15} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: '#111118', border: '1px solid #1e1e2e', borderRadius: '12px', padding: '1.5rem' }}>
        <div style={{ fontSize: '0.72rem', color: '#555', marginBottom: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Skill Breakdown</div>
        {candidate.skills.map(s => (
          <SkillBar key={s.skill} skill={s.skill} confidence={s.confidence} source={s.source} />
        ))}
      </div>
    </div>
  );
}
