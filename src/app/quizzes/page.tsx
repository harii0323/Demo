'use client';

import Link from 'next/link';
import { TOPICS } from '@/content/topics';

export default function QuizzesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Quiz Collection</h1>
        <p className="text-gray-600 text-lg">
          Test your understanding with topic-based quizzes covering ICT, e-learning, internet infrastructure, and more.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {TOPICS.map((topic) => (
          <div key={topic.id} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className={`${topic.color} p-5 text-white`}>
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-100">Topic {topic.number}</p>
              <h2 className="text-2xl font-bold mt-2">{topic.title}</h2>
            </div>

            <div className="p-5 space-y-4">
              <p className="text-gray-700 leading-relaxed">{topic.quiz.description}</p>

              <div className="flex items-center justify-between text-sm text-gray-600 border-t border-gray-200 pt-4">
                <span>{topic.quiz.questions.length} questions</span>
                <span>{topic.quiz.questions.length >= 5 ? 'Intermediate' : 'Basic'}</span>
              </div>

              <Link
                href={`/quiz/${topic.id}`}
                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 text-white px-4 py-3 font-semibold hover:bg-blue-700 transition-colors"
              >
                Start Quiz
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
