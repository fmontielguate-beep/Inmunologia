
import React, { useState, useEffect } from 'react';
import { Question, User, ScoreRecord, AnswerSheet } from './types';
import { quizQuestions } from './utils/quizData';
import LoginScreen from './components/LoginScreen';
import Quiz from './components/Quiz';
import ScoreScreen from './components/ScoreScreen';
import AdminScreen from './components/AdminScreen';

type AppMode = 'login' | 'quiz' | 'score' | 'admin' | 'test_quiz';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>('login');
  const [user, setUser] = useState<User | null>(null);
  const [score, setScore] = useState<number>(0);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);

  useEffect(() => {
    // Shuffle questions once on component mount
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  const handleStartQuiz = (currentUser: User) => {
    setUser(currentUser);
    setMode('quiz');
  };

  const handleStartTestQuiz = () => {
    setUser({ fullName: 'Test User', licenseNumber: '0000' });
    setMode('test_quiz');
  }

  const handleFinishQuiz = (answers: AnswerSheet) => {
    let correctAnswers = 0;
    shuffledQuestions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctAnswers++;
      }
    });
    const finalScore = Math.round((correctAnswers / shuffledQuestions.length) * 100);
    setScore(finalScore);

    if (user && mode !== 'test_quiz') {
      const existingScores: ScoreRecord[] = JSON.parse(localStorage.getItem('quizScores') || '[]');
      const newScore: ScoreRecord = { 
        ...user, 
        score: finalScore, 
        date: new Date().toLocaleString() 
      };
      localStorage.setItem('quizScores', JSON.stringify([...existingScores, newScore]));
    }
    
    setMode('score');
  };

  const handleViewAdmin = () => {
    setMode('admin');
  };

  const handleRestart = () => {
    // Reshuffle for a new attempt
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setUser(null);
    setScore(0);
    setMode('login');
  };


  const renderContent = () => {
    switch (mode) {
      case 'quiz':
      case 'test_quiz':
        return (
          <Quiz
            questions={shuffledQuestions}
            onFinish={handleFinishQuiz}
            isTestMode={mode === 'test_quiz'}
            onRestart={handleRestart}
          />
        );
      case 'score':
        return <ScoreScreen user={user} score={score} onRestart={handleRestart} isTestMode={user?.licenseNumber === '0000'} />;
      case 'admin':
        return <AdminScreen onBack={handleRestart} />;
      case 'login':
      default:
        return (
          <LoginScreen
            onStart={handleStartQuiz}
            onAdminLogin={handleViewAdmin}
            onTestMode={handleStartTestQuiz}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
