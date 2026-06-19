import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import Timer from '../components/Timer';

export default function TakeQuiz() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [email, setEmail] = useState('');
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/quiz/${id}`).then((res) => {
      setQuiz(res.data);
      setAnswers(new Array(res.data.questions.length).fill(null));
    });
  }, [id]);

  const handleAnswer = (qIndex, oIndex) => {
    const updated = [...answers];
    updated[qIndex] = oIndex;
    setAnswers(updated);
  };

  const handleSubmit = async () => {
    let calculatedScore = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) calculatedScore++;
    });
    setScore(calculatedScore);

    try {
      await api.post('/result/submit', {
        quizId: id, email, score: calculatedScore, total: quiz.questions.length
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed');
    }
  };

  if (!quiz) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading quiz...</p>;

  if (!started) {
    return (
      <div style={{ maxWidth: '400px', margin: '60px auto', textAlign: 'center' }}>
        <h2>{quiz.title}</h2>
        <p>{quiz.questions.length} questions • {quiz.duration} minutes</p>
        <input placeholder="Enter your email" required
          value={email} onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: '8px', margin: '15px 0' }} />
        <button onClick={() => email && setStarted(true)}
          style={{ padding: '10px 20px', background: '#4f46e5', color: 'white', border: 'none', cursor: 'pointer' }}>
          Start Quiz
        </button>
      </div>
    );
  }

  if (submitted) {
    return (
      <div style={{ textAlign: 'center', marginTop: '60px' }}>
        <h2>Quiz Completed!</h2>
        <p style={{ fontSize: '24px' }}>Your Score: {score} / {quiz.questions.length}</p>
      </div>
    );
  }

  if (error) {
    return <p style={{ textAlign: 'center', marginTop: '60px', color: 'red' }}>{error}</p>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto' }}>
      <Timer duration={quiz.duration} onTimeUp={handleSubmit} />
      <h2>{quiz.title}</h2>
      {quiz.questions.map((q, qIndex) => (
        <div key={qIndex} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd' }}>
          <p><strong>{qIndex + 1}. {q.questionText}</strong></p>
          {q.options.map((opt, oIndex) => (
            <label key={oIndex} style={{ display: 'block', margin: '5px 0' }}>
              <input type="radio" name={`q${qIndex}`}
                checked={answers[qIndex] === oIndex}
                onChange={() => handleAnswer(qIndex, oIndex)} /> {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit} style={{ padding: '10px 20px', background: '#4f46e5', color: 'white', border: 'none', cursor: 'pointer' }}>
        Submit Quiz
      </button>
    </div>
  );
}