'use client';

import React from 'react';
import { Dashboard, TopicCard } from '@/components';
import { TOPICS } from '@/content/topics';

export default function DashboardPage() {
  const stats = {
    topicsCompleted: 1,
    totalTopics: 6,
    averageQuizScore: 85,
    activitiesCompleted: 3,
    learningObjectsCreated: 1,
    postersCreated: 0,
    mindMapsCreated: 0,
    totalLearningTime: 180,
  };

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-2">📊 Your Learning Dashboard</h1>
        <p className="text-gray-600 text-lg">Track your progress through all topics</p>
      </div>

      {/* Main Dashboard */}
      <Dashboard stats={stats} />

      {/* Topics Status */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Topics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPICS.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={{
                ...topic,
                progress: topic.id === 1 ? 100 : topic.id === 2 ? 50 : 0,
                isCompleted: topic.id === 1,
              }}
            />
          ))}
        </div>
      </div>

      {/* Achievements Section */}
      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg shadow-md p-8 border border-yellow-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">🏆 Your Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <p className="text-4xl mb-2">🎓</p>
            <h3 className="font-bold text-gray-800">First Steps</h3>
            <p className="text-gray-600 text-sm">Completed first topic</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm opacity-50">
            <p className="text-4xl mb-2">⭐</p>
            <h3 className="font-bold text-gray-800">Quiz Master</h3>
            <p className="text-gray-600 text-sm">Score 90% or higher on all quizzes</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm opacity-50">
            <p className="text-4xl mb-2">🚀</p>
            <h3 className="font-bold text-gray-800">Speed Learner</h3>
            <p className="text-gray-600 text-sm">Complete all 6 topics</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm opacity-50">
            <p className="text-4xl mb-2">🎨</p>
            <h3 className="font-bold text-gray-800">Creative Designer</h3>
            <p className="text-gray-600 text-sm">Create 5 posters or mind maps</p>
          </div>
        </div>
      </div>

      {/* Learning Tips */}
      <div className="bg-blue-50 rounded-lg shadow-md p-8 border border-blue-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">💡 Learning Tips</h2>
        <ul className="space-y-3">
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">1.</span>
            <span className="text-gray-700">Complete topics in order for better understanding of concepts</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">2.</span>
            <span className="text-gray-700">Use mind maps to visualize relationships between concepts</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">3.</span>
            <span className="text-gray-700">Take quizzes multiple times to improve your scores</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">4.</span>
            <span className="text-gray-700">Create your own learning objects to deepen understanding</span>
          </li>
          <li className="flex gap-3">
            <span className="text-blue-600 font-bold">5.</span>
            <span className="text-gray-700">Participate in all interactive activities for better retention</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
