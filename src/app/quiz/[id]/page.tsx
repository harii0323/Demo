'use client';

import React from 'react';
import { TOPICS } from '@/content/topics';
import { QuizEngine } from '@/components';

interface QuizPageProps {
  params: Promise<{ id: string }>;
}

export default function QuizPage({ params }: QuizPageProps) {
  const { id } = React.use(params);
  const topicId = parseInt(id);
  const topic = TOPICS.find((t) => t.id === topicId);

  if (!topic) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-gray-800">Quiz Not Found</h1>
        <p className="text-gray-600 mt-2">The quiz you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className={`${topic.color} text-white rounded-lg shadow-lg p-8`}>
        <h1 className="text-4xl font-bold mb-2">📝 {topic.quiz.title}</h1>
        <p className="text-lg text-gray-100">{topic.quiz.description}</p>
      </div>

      <QuizEngine quiz={topic.quiz} />
    </div>
  );
}
