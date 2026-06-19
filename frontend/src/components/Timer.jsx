import { useState, useEffect } from 'react';

export default function Timer({ duration, onTimeUp }) {
  const [seconds, setSeconds] = useState(duration * 60);

  useEffect(() => {
    if (seconds <= 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(interval);
  }, [seconds]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return (
    <div style={{ fontWeight: 'bold', fontSize: '18px', color: seconds < 30 ? 'red' : 'black' }}>
      Time left: {minutes}:{secs < 10 ? '0' : ''}{secs}
    </div>
  );
}