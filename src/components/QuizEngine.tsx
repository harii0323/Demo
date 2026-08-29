import React, { useState, useEffect } from 'react';
import { Quiz, QuizQuestion, QuizAttempt } from '@/types';
import { FiCheck, FiX } from 'react-icons/fi';

interface QuizEngineProps {
  quiz: Quiz;
  onComplete?: (attempt: QuizAttempt) => void;
  className?: string;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({ quiz, onComplete, className = '' }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quiz.questions.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswerSelect = (optionIndex: number) => {
    if (!showResults) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = optionIndex;
      setAnswers(newAnswers);
    }
  };

  const handleSubmit = () => {
    let correctCount = 0;
    answers.forEach((answer, index) => {
      if (answer === quiz.questions[index].correctAnswer) {
        correctCount++;
      }
    });
    const percentage = Math.round((correctCount / quiz.questions.length) * 100);
    setScore(percentage);
    setShowResults(true);

    if (onComplete) {
      onComplete({
        id: Math.random().toString(36).substr(2, 9),
        quizId: quiz.id,
        userId: 'current-user',
        answers,
        score: correctCount,
        percentage,
        completed: true,
        attemptedAt: new Date(),
      });
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(quiz.questions.length).fill(null));
    setShowResults(false);
    setScore(0);
  };

  const question = quiz.questions[currentQuestion];
  const isAnswered = answers[currentQuestion] !== null;
  const isCorrect = answers[currentQuestion] === question.correctAnswer;

  if (showResults) {
    return (
      <div className={`max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg ${className}`}>
        <div className="text-center mb-8">
          <div className="text-6xl font-bold text-blue-600 mb-4">{score}%</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
          <p className="text-gray-600 text-lg">
            You got {answers.filter((a, i) => a === quiz.questions[i].correctAnswer).length} out of {quiz.questions.length} correct
          </p>
        </div>

        {/* Results Summary */}
        <div className="mb-8 space-y-3">
          {quiz.questions.map((q, index) => (
            <div key={q.id} className="p-4 border-l-4 bg-gray-50 rounded">
              <div className="flex items-start gap-3">
                {answers[index] === q.correctAnswer ? (
                  <FiCheck className="text-green-500 text-xl flex-shrink-0 mt-1" />
                ) : (
                  <FiX className="text-red-500 text-xl flex-shrink-0 mt-1" />
                )}
                <div>
                  <p className="font-semibold text-gray-800">Question {index + 1}: {q.question}</p>
                  {answers[index] !== q.correctAnswer && (
                    <div className="mt-2 text-sm">
                      <p className="text-red-600">Your answer: {q.options[answers[index] || 0]}</p>
                      <p className="text-green-600">Correct answer: {q.options[q.correctAnswer]}</p>
                    </div>
                  )}
                  {q.explanation && (
                    <p className="text-gray-600 mt-2 italic">{q.explanation}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleRetry}
            className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry Quiz
          </button>
          <button
            className="bg-gray-300 text-gray-800 font-semibold py-3 px-8 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Back to Topic
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg ${className}`}>
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-bold text-gray-800">{quiz.title}</h2>
          <span className="text-sm font-medium text-gray-600">
            Question {currentQuestion + 1}/{quiz.questions.length}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / quiz.questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">{question.question}</h3>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`w-full text-left p-4 border-2 rounded-lg transition-all ${
                answers[currentQuestion] === index
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-gray-50 hover:border-gray-300'
              } ${
                showResults && index === question.correctAnswer
                  ? 'border-green-500 bg-green-50'
                  : showResults && answers[currentQuestion] === index && index !== question.correctAnswer
                  ? 'border-red-500 bg-red-50'
                  : ''
              }`}
              disabled={showResults}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    answers[currentQuestion] === index
                      ? 'border-blue-600 bg-blue-600'
                      : 'border-gray-300'
                  }`}
                >
                  {answers[currentQuestion] === index && (
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="font-medium text-gray-800">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {isAnswered && !showResults && (
          <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">{question.feedback}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-4 justify-between">
        <button
          onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
          disabled={currentQuestion === 0}
          className="bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>

        <div className="flex gap-2">
          {quiz.questions.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentQuestion(index)}
              className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                index === currentQuestion
                  ? 'bg-blue-600 text-white'
                  : answers[index] !== null
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {currentQuestion === quiz.questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            className="bg-green-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={() => setCurrentQuestion(Math.min(quiz.questions.length - 1, currentQuestion + 1))}
            className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};
