import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

export default function Results() {
  const { quizId } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    api.get(`/result/${quizId}`).then((res) => setResults(res.data));
  }, [quizId]);

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto' }}>
      <h2>Quiz Results</h2>
      {results.length === 0 ? <p>No submissions yet.</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#4f46e5', color: 'white' }}>
              <th style={{ padding: '10px' }}>Email</th>
              <th style={{ padding: '10px' }}>Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r._id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px' }}>{r.email}</td>
                <td style={{ padding: '10px' }}>{r.score} / {r.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}