'use client';

import React, { useState } from 'react';
import { TOPICS } from '@/content/topics';
import {
  TopicCard,
  PosterViewer,
  PresentationViewer,
  MindMapViewer,
  ActivityComponent,
  QuizEngine,
} from '@/components';
import { FiChevronDown } from 'react-icons/fi';

interface TopicPageProps {
  params: Promise<{ id: string }>;
}

export default function TopicPage({ params }: TopicPageProps) {
  const { id } = React.use(params);
  const topicId = parseInt(id);
  const topic = TOPICS.find((t) => t.id === topicId);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['overview']));

  if (!topic) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold text-gray-800">Topic Not Found</h1>
        <p className="text-gray-600 mt-2">The topic you're looking for doesn't exist.</p>
      </div>
    );
  }

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const Section = ({ id, title, children }: any) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      <button
        onClick={() => toggleSection(id)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors border-b border-gray-200"
      >
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <FiChevronDown
          size={24}
          className={`text-gray-600 transition-transform ${
            expandedSections.has(id) ? 'rotate-180' : ''
          }`}
        />
      </button>
      {expandedSections.has(id) && <div className="p-6">{children}</div>}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Topic Header */}
      <div className={`${topic.color} text-white rounded-lg shadow-lg p-8`}>
        <div className="flex items-start gap-4">
          <div className="text-6xl">{topic.icon}</div>
          <div>
            <p className="text-blue-100">TOPIC {topic.number}</p>
            <h1 className="text-4xl font-bold mb-2">{topic.title}</h1>
            <p className="text-lg text-gray-100 max-w-2xl">{topic.description}</p>
          </div>
        </div>
      </div>

      {/* Learning Objectives */}
      <Section id="objectives" title="Learning Objectives">
        <ul className="space-y-3">
          {topic.objectives.map((obj, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">✓</span>
              <span className="text-gray-700 text-lg">{obj}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Poster/Infographic */}
      <Section id="poster" title="Poster & Infographic">
        <PosterViewer poster={topic.content.poster} />
      </Section>

      {/* Presentation */}
      <Section id="presentation" title="Presentation Slides">
        <PresentationViewer slides={topic.content.presentation} />
      </Section>

      {/* Mind Map */}
      <Section id="mindmap" title="Mind Map">
        <MindMapViewer rootNode={topic.content.mindMap} />
      </Section>

      {/* Interactive Activity */}
      <Section id="activity" title="Interactive Activity">
        <ActivityComponent activity={topic.content.activity} />
      </Section>

      {/* Practical Activity */}
      <Section id="practical" title="Practical Activity">
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-800">{topic.content.practicalActivity.title}</h3>
          <div className="space-y-4">
            {topic.content.practicalActivity.steps.map((step, index) => (
              <div key={step.id} className="border-l-4 border-blue-600 pl-6 py-2">
                <h4 className="text-lg font-bold text-gray-800">
                  Step {index + 1}: {step.title}
                </h4>
                <p className="text-gray-600 mt-1">{step.description}</p>
                <ul className="list-disc list-inside text-gray-700 mt-3 space-y-1">
                  {step.instructions.map((instruction, idx) => (
                    <li key={idx}>{instruction}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Summary */}
      <Section id="summary" title="Summary">
        <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
          <p className="text-gray-800 text-lg leading-relaxed">{topic.content.summary}</p>
        </div>
      </Section>

      {/* Quiz */}
      <Section id="quiz" title="Topic Quiz">
        <QuizEngine quiz={topic.quiz} />
      </Section>

      {/* Mark Complete Button */}
      <div className="flex gap-4 justify-center py-6">
        <button className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition-colors text-lg">
          ✓ Mark Topic Complete
        </button>
        <button className="bg-gray-400 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-500 transition-colors text-lg">
          ← Back to Topics
        </button>
      </div>
    </div>
  );
}
