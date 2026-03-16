import React, { useEffect, useState } from 'react';
import CandidateCard from '../components/CandidateCard';

export default function Matcher({ navigate }) {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/jobs').then(r => r.json()).then(setJobs);
  }, []);

  const runMatch = async (job) => {
    setSelectedJob(job);
    setLoading(true);
    const res = await fetch('/api/match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ job_id: job.id }),
    });
    const data = await res.json();
    setResults(data);
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#e8e8f0', marginBottom: '0.4rem', letterSpacing: '-0.03em' }}>
        Job Matcher
      </h1>
      <p style={{ color: '#555', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
        Select a role to see ranked candidates by demonstrated skill fit
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '10px', marginBottom: '2rem' }}>
        {jobs.map(job => (
          <div
            key={job.id}
            onClick={() => runMatch(job)}
            style={{
              background: selectedJob?.id === job.id ? '#1e1e3f' : '#111118',
              border: `1px solid ${selectedJob?.id === job.id ? '#a78bfa' : '#1e1e2e'}`,
              borderRadius: '12px', padding: '1rem', cursor: 'pointer',
              transition: 'all 0.15s',
            }}
          >
            <div style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '0.95rem', color: '#e8e8f0' }}>{job.title}</div>
            <div style={{ fontSize: '0.75rem', color: '#a78bfa', marginTop: '2px' }}>{job.company}</div>
            <div style={{ marginTop: '0.75rem', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {job.required_skills.slice(0, 3).map(s => (
                <span key={s} style={{ fontSize: '0.65rem', padding: '2px 6px', borderRadius: '4px', background: '#2a2a3f', color: '#888' }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedJob && (
        <>
          <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h2 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '1rem', color: '#888' }}>
              Results for {selectedJob.title} at {selectedJob.company}
            </h2>
            {loading && <span style={{ fontSize: '0.75rem', color: '#555' }}>Matching...</span>}
          </div>

          {!loading && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '12px' }}>
              {results.map((r, i) => (
                <div key={r.candidate.id} style={{ position: 'relative' }}>
                  {i === 0 && (
                    <div style={{
                      position: 'absolute', top: '-10px', left: '12px', zIndex: 1,
                      background: '#a78bfa', color: '#0a0a0f', fontSize: '0.65rem',
                      fontWeight: 700, padding: '2px 8px', borderRadius: '4px',
                      fontFamily: 'Syne',
                    }}>TOP MATCH</div>
                  )}
                  <CandidateCard
                    candidate={r.candidate}
                    matchScore={r.match_score}
                    matchedRequired={r.matched_required}
                    missingSkills={r.missing_skills}
                    navigate={navigate}
                  />
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {!selectedJob && (
        <div style={{ textAlign: 'center', color: '#333', padding: '4rem', fontSize: '0.9rem' }}>
          Select a job above to see matched candidates
        </div>
      )}
    </div>
  );
}
