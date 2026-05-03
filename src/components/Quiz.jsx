import React, { useState } from 'react';
import { quizQuestions } from '../data/mockData';
import { Award, RefreshCcw, CheckCircle2, XCircle } from 'lucide-react';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(null);

  const handleAnswerClick = (optionIndex) => {
    setSelectedAnswer(optionIndex);
    const correct = optionIndex === quizQuestions[currentQuestion].correctAnswer;
    setIsAnswerCorrect(correct);

    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < quizQuestions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setIsAnswerCorrect(null);
      } else {
        setShowScore(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswer(null);
    setIsAnswerCorrect(null);
  };

  return (
    <div className="glass animate-fade-in" style={{
      maxWidth: '600px',
      margin: '2rem auto',
      padding: '2rem',
      borderRadius: '1rem',
      textAlign: 'center'
    }}>
      {showScore ? (
        <div style={{ padding: '2rem 0' }}>
          <Award size={64} style={{ color: 'var(--accent-primary)', margin: '0 auto 1rem auto' }} />
          <h2>Quiz Completed!</h2>
          <p style={{ fontSize: '1.2rem', margin: '1rem 0 2rem 0' }}>
            You scored {score} out of {quizQuestions.length}
          </p>
          <div style={{
            width: '100%',
            height: '10px',
            backgroundColor: 'var(--bg-input)',
            borderRadius: '5px',
            marginBottom: '2rem',
            overflow: 'hidden'
          }}>
            <div style={{
              width: ((score / quizQuestions.length) * 100) + "%",
              height: '100%',
              backgroundColor: score > 3 ? 'var(--success)' : (score > 1 ? 'var(--warning)' : 'var(--danger)'),
              transition: 'width 1s ease-in-out'
            }}></div>
          </div>
          <button onClick={restartQuiz} className="btn btn-primary">
            <RefreshCcw size={18} /> Try Again
          </button>
        </div>
      ) : (
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
            color: 'var(--text-muted)',
            fontSize: '0.9rem'
          }}>
            <span>Question {currentQuestion + 1} of {quizQuestions.length}</span>
            <span>Score: {score}</span>
          </div>

          <h3 style={{ marginBottom: '2rem', minHeight: '60px' }}>
            {quizQuestions[currentQuestion].question}
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {quizQuestions[currentQuestion].options.map((option, index) => {
              let buttonStyle = {
                padding: '1rem',
                textAlign: 'left',
                width: '100%',
                borderRadius: '0.5rem',
                border: '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                cursor: selectedAnswer === null ? 'pointer' : 'default',
                transition: 'all 0.2s',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              };

              if (selectedAnswer !== null) {
                if (index === quizQuestions[currentQuestion].correctAnswer) {
                  buttonStyle.backgroundColor = 'rgba(16, 185, 129, 0.1)';
                  buttonStyle.borderColor = 'var(--success)';
                  buttonStyle.color = 'var(--success)';
                } else if (index === selectedAnswer) {
                  buttonStyle.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                  buttonStyle.borderColor = 'var(--danger)';
                  buttonStyle.color = 'var(--danger)';
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => selectedAnswer === null && handleAnswerClick(index)}
                  style={buttonStyle}
                  onMouseOver={(e) => {
                    if (selectedAnswer === null) {
                      e.currentTarget.style.borderColor = 'var(--accent-primary)';
                      e.currentTarget.style.backgroundColor = 'var(--bg-input)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (selectedAnswer === null) {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                    }
                  }}
                >
                  {option}
                  {selectedAnswer !== null && index === quizQuestions[currentQuestion].correctAnswer && <CheckCircle2 size={18} color="var(--success)" />}
                  {selectedAnswer === index && index !== quizQuestions[currentQuestion].correctAnswer && <XCircle size={18} color="var(--danger)" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz;
