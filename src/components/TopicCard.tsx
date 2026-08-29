import React from 'react';
import Link from 'next/link';
import { Topic } from '@/types';
import { FiArrowRight } from 'react-icons/fi';

interface TopicCardProps {
  topic: Topic;
  onClick?: () => void;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic, onClick }) => {
  const completionPercentage = topic.progress || 0;

  return (
    <div
      className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow overflow-hidden cursor-pointer transform hover:scale-105 transition-transform"
      onClick={onClick}
    >
      <div className={`${topic.color} h-16 flex items-center justify-center text-white text-4xl`}>
        {topic.icon}
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-sm font-semibold text-gray-500">TOPIC {topic.number}</p>
            <h3 className="text-xl font-bold text-gray-800 mt-1">{topic.title}</h3>
          </div>
          {topic.isCompleted && (
            <div className="text-green-500 text-2xl">✓</div>
          )}
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{topic.description}</p>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium text-gray-600">Progress</span>
            <span className="text-xs font-bold text-gray-700">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className={`${topic.color} h-2 rounded-full transition-all duration-300`}
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Link
            href={`/topics/${topic.id}`}
            className={`${topic.color} text-white font-semibold py-2 px-3 rounded-lg text-center text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-1`}
          >
            Learn <FiArrowRight size={14} />
          </Link>
          <Link
            href={`/quiz/${topic.id}`}
            className="bg-gray-800 text-white font-semibold py-2 px-3 rounded-lg text-center text-sm hover:bg-gray-700 transition-colors"
          >
            Quiz
          </Link>
        </div>
      </div>
    </div>
  );
};
