'use client';

import React, { useState } from 'react';
import { TopicCard } from '@/components/TopicCard';
import { TOPICS } from '@/content/topics';
import { FiTarget, FiBook, FiAward } from 'react-icons/fi';

export default function Home() {
  const [userProgress] = useState({
    topicsCompleted: 1,
    totalTopics: 6,
    averageQuizScore: 85,
    activitiesCompleted: 3,
    learningObjectsCreated: 1,
    postersCreated: 0,
    mindMapsCreated: 0,
    totalLearningTime: 180,
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-lg p-12">
        <div className="max-w-3xl">
          <h1 className="text-5xl font-bold mb-4">🎓 ICT & New Media Learning Hub</h1>
          <p className="text-xl text-blue-100 mb-6">
            Master Information and Communication Technology and New Media through interactive learning
          </p>
          <div className="flex gap-4 flex-wrap">
            <div className="flex items-center gap-2 bg-blue-700 px-4 py-2 rounded-lg">
              <FiTarget size={20} />
              <span>6 Comprehensive Topics</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-700 px-4 py-2 rounded-lg">
              <FiBook size={20} />
              <span>Interactive Activities</span>
            </div>
            <div className="flex items-center gap-2 bg-blue-700 px-4 py-2 rounded-lg">
              <FiAward size={20} />
              <span>Real-world Applications</span>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Stats */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-medium">Topics Completed</p>
          <p className="text-4xl font-bold text-blue-600 mt-2">{userProgress.topicsCompleted}/{userProgress.totalTopics}</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{ width: `${(userProgress.topicsCompleted / userProgress.totalTopics) * 100}%` }}
            ></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-medium">Quiz Score</p>
          <p className="text-4xl font-bold text-green-600 mt-2">{userProgress.averageQuizScore}%</p>
          <p className="text-gray-600 text-sm mt-2">Average performance</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-medium">Activities</p>
          <p className="text-4xl font-bold text-purple-600 mt-2">{userProgress.activitiesCompleted}</p>
          <p className="text-gray-600 text-sm mt-2">Completed</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-gray-600 text-sm font-medium">Learning Time</p>
          <p className="text-4xl font-bold text-orange-600 mt-2">{Math.floor(userProgress.totalLearningTime / 60)}h</p>
          <p className="text-gray-600 text-sm mt-2">Total invested</p>
        </div>
      </section>

      {/* Topics Section */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Start Learning</h2>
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
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 rounded-lg p-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">What You'll Learn</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="text-4xl mb-4">📖</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Comprehensive Content</h3>
            <p className="text-gray-700">
              Learn ICT fundamentals, e-learning systems, learning objects, and internet infrastructure
              through detailed posters, presentations, and interactive mind maps.
            </p>
          </div>
          <div>
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Interactive Activities</h3>
            <p className="text-gray-700">
              Engage with matching games, flashcards, drag-and-drop activities, and practical exercises
              to reinforce your learning.
            </p>
          </div>
          <div>
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Assessment & Feedback</h3>
            <p className="text-gray-700">
              Test your knowledge with topic-specific quizzes and a comprehensive final assessment
              covering all six topics.
            </p>
          </div>
          <div>
            <div className="text-4xl mb-4">🛠️</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Creative Tools</h3>
            <p className="text-gray-700">
              Create your own posters, mind maps, presentations, and learning objects using
              built-in educational tools.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white rounded-lg p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
        <p className="text-lg text-blue-100 mb-6">
          Choose a topic above and begin your ICT and New Media learning journey today!
        </p>
      </section>
    </div>
  );
}
