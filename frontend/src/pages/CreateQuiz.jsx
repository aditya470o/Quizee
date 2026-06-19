import { useState } from 'react';
import api from '../api';

export default function CreateQuiz() {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(5);
  const [questions, setQuestions] = useState([
    { questionText: '', options: ['', '', '', ''], correctAnswer: 0 }
  ]);
  const [quizLink, setQuizLink] = useState('');

  const addQuestion = () => {
    setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: 0 }]);
  };

  const updateQuestion = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const updateOption = (qIndex, oIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[oIndex] = value;
    setQuestions(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/quiz/create', { title, questions, duration });
      setQuizLink(`${window.location.origin}/quiz/${res.data._id}`);
    } catch (err) {
      alert('Failed to create quiz');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
      <h2>Create a Quiz</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input placeholder="Quiz Title" required value={title} onChange={(e) => setTitle(e.target.value)} />
        <label>Duration (minutes):
          <input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} style={{ marginLeft: '10px' }} />
        </label>

        {questions.map((q, qIndex) => (
          <div key={qIndex} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <input placeholder={`Question ${qIndex + 1}`} required
              value={q.questionText}
              onChange={(e) => updateQuestion(qIndex, 'questionText', e.target.value)}
              style={{ width: '100%', marginBottom: '10px' }} />

            {q.options.map((opt, oIndex) => (
              <input key={oIndex} placeholder={`Option ${oIndex + 1}`} required
                value={opt}
                onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                style={{ width: '100%', marginBottom: '6px' }} />
            ))}

            <label>Correct Answer (option number 1-4):
              <input type="number" min="1" max="4"
                value={q.correctAnswer + 1}
                onChange={(e) => updateQuestion(qIndex, 'correctAnswer', Number(e.target.value) - 1)}
                style={{ marginLeft: '10px', width: '50px' }} />
            </label>
          </div>
        ))}

        <button type="button" onClick={addQuestion}>+ Add Question</button>
        <button type="submit" style={{ padding: '10px', background: '#4f46e5', color: 'white', border: 'none', cursor: 'pointer' }}>
          Create Quiz
        </button>
      </form>

      {quizLink && (
        <div style={{ marginTop: '20px', padding: '15px', background: '#f0f0f0' }}>
          <p>Quiz created! Share this link:</p>
          <a href={quizLink}>{quizLink}</a>
          <br /><br />
          <a href={`/results/${quizLink.split('/').pop()}`}>View Results →</a>
        </div>
      )}
    </div>
  );
}