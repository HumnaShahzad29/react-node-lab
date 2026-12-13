import React, { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('');
  const [info, setInfo] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/message')
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.error('Error:', err));

    fetch('http://localhost:5000/api/info')
      .then((res) => res.json())
      .then((data) => setInfo(data.info))
      .catch((err) => console.error('Error:', err));
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>React + Node.js Lab</h1>
      <p><strong>Message from backend:</strong> {message}</p>
      <p><strong>Info from backend:</strong> {info}</p>
    </div>
  );
}

export default App;
