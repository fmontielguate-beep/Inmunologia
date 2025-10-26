
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Question, AnswerSheet } from '../types';

interface QuizProps {
  questions: Question[];
  onFinish: (answers: AnswerSheet) => void;
  isTestMode: boolean;
  onRestart: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onFinish, isTestMode, onRestart }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerSheet>({});
  const [flagged, setFlagged] = useState<number[]>([]);
  
  const totalTime = useMemo(() => questions.length * 90, [questions.length]);
  const [timeLeft, setTimeLeft] = useState(totalTime);

  const finishQuiz = useCallback(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    onFinish(answers);
  }, [answers, onFinish]);

  useEffect(() => {
    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prevTime => prevTime - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, finishQuiz]);

  const handleSelectAnswer = (questionId: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const toggleFlag = (questionId: number) => {
    setFlagged(prev =>
      prev.includes(questionId) ? prev.filter(id => id !== questionId) : [...prev, questionId]
    );
  };
  
  const currentQuestion = questions[currentQuestionIndex];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-xl shadow-lg border-2 border-blue-200">
      {/* Sidebar */}
      <aside className="w-full md:w-1/4 lg:w-1/5 bg-blue-50 p-4 rounded-lg border border-blue-200 h-full md:max-h-[75vh] overflow-y-auto">
        <h2 className="text-xl font-bold text-blue-800 mb-4">Preguntas</h2>
        <div className="grid grid-cols-5 gap-2">
          {questions.map((q, index) => (
            <button
              key={q.id}
              onClick={() => setCurrentQuestionIndex(index)}
              className={`w-10 h-10 flex items-center justify-center rounded-md font-bold text-sm transition
                ${index === currentQuestionIndex ? 'bg-blue-600 text-white ring-2 ring-blue-400' : ''}
                ${answers[q.id] ? 'bg-green-200 text-green-800' : 'bg-white text-blue-800 border border-blue-300'}
                ${flagged.includes(q.id) ? 'ring-2 ring-yellow-500' : ''}
              `}
            >
              {index + 1}
            </button>
          ))}
        </div>
         {isTestMode && (
          <button
            onClick={onRestart}
            className="mt-6 w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition"
          >
            Reiniciar Examen
          </button>
        )}
      </aside>

      {/* Main Content */}
      <main className="w-full md:w-3/4 lg:w-4/5">
        <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
          <h1 className="text-2xl font-bold">Pregunta {currentQuestionIndex + 1} de {questions.length}</h1>
          <div className="text-2xl font-mono bg-white text-blue-800 px-3 py-1 rounded-md shadow-inner">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
        </div>

        <div className="p-6 bg-white rounded-b-lg shadow-inner">
          <p className="text-lg text-gray-800 mb-6 min-h-[6rem]">{currentQuestion.question}</p>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200
                  ${answers[currentQuestion.id] === option
                    ? 'bg-blue-100 border-blue-500 shadow-md'
                    : 'bg-gray-50 border-gray-200 hover:bg-blue-50 hover:border-blue-300'
                  }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={option}
                  checked={answers[currentQuestion.id] === option}
                  onChange={() => handleSelectAnswer(currentQuestion.id, option)}
                  className="w-5 h-5 mr-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                />
                <span className="text-gray-700 flex-1">{option}</span>
              </label>
            ))}
          </div>

          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
             <button
              onClick={() => toggleFlag(currentQuestion.id)}
              className={`px-6 py-2 rounded-md font-semibold transition flex items-center gap-2
                ${flagged.includes(currentQuestion.id) ? 'bg-yellow-400 text-yellow-900' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 6a3 3 0 013-3h10a1 1 0 01.8 1.6L14.25 8l2.55 3.4A1 1 0 0116 13H6a1 1 0 01-1-1V6z" clipRule="evenodd" />
              </svg>
              {flagged.includes(currentQuestion.id) ? 'Marcada' : 'Marcar para revisar'}
            </button>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                disabled={currentQuestionIndex === 0}
                className="px-8 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              {currentQuestionIndex < questions.length - 1 ? (
                <button
                  onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))}
                  className="px-8 py-3 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600"
                >
                  Siguiente
                </button>
              ) : (
                <button
                  onClick={finishQuiz}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700"
                >
                  Finalizar Examen
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Quiz;
