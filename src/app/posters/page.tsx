'use client';

import Link from 'next/link';
import { PosterViewer } from '@/components';
import { TOPICS } from '@/content/topics';

export default function PostersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Poster Collection</h1>
        <p className="text-gray-600 text-lg">
          Browse visual summaries and infographic posters for each ICT and new media topic.
        </p>
      </div>

      <div className="space-y-10">
        {TOPICS.map((topic) => (
          <div key={topic.id} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
            <div className="px-6 py-5 border-b border-gray-200 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  Topic {topic.number}
                </p>
                <h2 className="text-2xl font-bold text-gray-800">{topic.title}</h2>
              </div>
              <Link
                href={`/topics/${topic.id}`}
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 text-white px-4 py-2 font-medium hover:bg-blue-700 transition-colors"
              >
                Open Topic
              </Link>
            </div>

            <div className="p-4 md:p-6">
              <PosterViewer poster={topic.content.poster} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
