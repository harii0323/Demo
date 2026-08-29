'use client';

import React from 'react';
import { TopicCard } from '@/components/TopicCard';
import { TOPICS } from '@/content/topics';

export default function TopicsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">All Topics</h1>
        <p className="text-gray-600 text-lg">
          Explore all 6 topics covering ICT fundamentals, e-learning systems, and internet infrastructure.
        </p>
      </div>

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
  );
}
