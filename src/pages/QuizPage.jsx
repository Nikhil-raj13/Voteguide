import React from 'react';
import Quiz from '../components/Quiz';

const QuizPage = () => {
  return (
    <div className="container main-content" style={{ padding: '2rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h1>Test Your Election Knowledge</h1>
        <p>Take this quick quiz to see how well you understand the voting process in India.</p>
      </div>
      <Quiz />
    </div>
  );
};

export default QuizPage;
