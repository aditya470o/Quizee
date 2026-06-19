import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div style={{ textAlign: 'center', marginTop: '80px' }}>
      <h1>Welcome to Quizee</h1>
      <p>Create and take quizzes with ease.</p>
      {user?.role === 'admin' && (
        <Link to="/create-quiz">
          <button style={{ padding: '12px 24px', marginTop: '20px', background: '#4f46e5', color: 'white', border: 'none', cursor: 'pointer' }}>
            Create a Quiz
          </button>
        </Link>
      )}
    </div>
  );
}
