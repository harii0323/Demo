import React, { useState } from 'react';
import { Activity, ActivityItem } from '@/types';
import { FiCheck, FiX } from 'react-icons/fi';

interface ActivityComponentProps {
  activity: Activity;
  onComplete?: (activity: Activity) => void;
  className?: string;
}

export const ActivityComponent: React.FC<ActivityComponentProps> = ({ activity, onComplete, className = '' }) => {
  const [selectedItems, setSelectedItems] = useState<{ [key: string]: string }>({});
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (itemId: string, value: string) => {
    if (!completed) {
      setSelectedItems({
        ...selectedItems,
        [itemId]: value,
      });
    }
  };

  const handleSubmit = () => {
    let correctCount = 0;
    let totalCount = 0;

    activity.items.forEach((item) => {
      if (item.correct) {
        totalCount++;
        if (selectedItems[item.id] === item.correct) {
          correctCount++;
        }
      }
    });

    const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    setScore(percentage);
    setCompleted(true);

    if (onComplete) {
      onComplete({
        ...activity,
        completed: true,
        score: percentage,
      });
    }
  };

  if (completed) {
    return (
      <div className={`bg-white rounded-lg shadow-lg p-8 ${className}`}>
        <div className="text-center mb-8">
          <div className="text-6xl font-bold text-blue-600 mb-4">{score}%</div>
          <h2 className="text-3xl font-bold text-gray-800">Activity Complete!</h2>
        </div>

        {/* Results */}
        <div className="space-y-3 mb-8">
          {activity.items.map((item) => {
            const isCorrect = selectedItems[item.id] === item.correct;
            return (
              <div key={item.id} className="p-4 border-l-4 rounded bg-gray-50" style={{ borderColor: isCorrect ? '#10b981' : '#ef4444' }}>
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <FiCheck className="text-green-500 text-xl flex-shrink-0 mt-1" />
                  ) : (
                    <FiX className="text-red-500 text-xl flex-shrink-0 mt-1" />
                  )}
                  <div>
                    <p className="font-semibold text-gray-800">{item.question}</p>
                    {!isCorrect && (
                      <div className="mt-2 text-sm">
                        <p className="text-red-600">Your answer: {selectedItems[item.id]}</p>
                        <p className="text-green-600">Correct answer: {item.correct}</p>
                      </div>
                    )}
                    {item.feedback && (
                      <p className="text-gray-600 mt-2 italic">{item.feedback}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={() => {
              setCompleted(false);
              setSelectedItems({});
              setScore(0);
            }}
            className="bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-lg shadow-lg p-8 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{activity.title}</h2>
      <p className="text-gray-600 mb-8">{activity.description}</p>

      <div className="space-y-6 mb-8">
        {activity.items.map((item, index) => (
          <div key={item.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <p className="font-semibold text-gray-800 mb-3">{index + 1}. {item.question}</p>

            {activity.type === 'matching' && item.options && (
              <select
                value={selectedItems[item.id] || ''}
                onChange={(e) => handleSelect(item.id, e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Select an answer --</option>
                {item.options.map((option, idx) => (
                  <option key={idx} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}

            {activity.type === 'dragdrop' && item.options && (
              <div className="grid grid-cols-2 gap-3">
                {item.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(item.id, option)}
                    className={`p-3 rounded-lg border-2 transition-all text-left ${
                      selectedItems[item.id] === option
                        ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold'
                        : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}

            {activity.type === 'fillblank' && (
              <input
                type="text"
                value={selectedItems[item.id] || ''}
                onChange={(e) => handleSelect(item.id, e.target.value)}
                placeholder="Type your answer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition-colors"
      >
        Submit Activity
      </button>
    </div>
  );
};
