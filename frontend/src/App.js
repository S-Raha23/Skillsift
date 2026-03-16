import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Matcher from './pages/Matcher';
import Analyze from './pages/Analyze';
import CandidateDetail from './pages/CandidateDetail';

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const navigate = (p, data = null) => {
    setPage(p);
    if (data) setSelectedCandidate(data);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f' }}>
      <Navbar page={page} navigate={navigate} />
      {page === 'home' && <Home navigate={navigate} />}
      {page === 'matcher' && <Matcher navigate={navigate} />}
      {page === 'analyze' && <Analyze navigate={navigate} />}
      {page === 'candidate' && <CandidateDetail candidate={selectedCandidate} navigate={navigate} />}
    </div>
  );
}
