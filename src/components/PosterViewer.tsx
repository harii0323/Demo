import React from 'react';
import { PosterContent } from '@/types';

interface PosterViewerProps {
  poster: PosterContent;
  className?: string;
}

export const PosterViewer: React.FC<PosterViewerProps> = ({ poster, className = '' }) => {
  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${className}`}>
      {/* Poster Canvas */}
      <div className="bg-gradient-to-b from-gray-100 to-gray-50 p-8" style={{ minHeight: '600px' }}>
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md" style={{ minHeight: '500px' }}>
          {/* Poster Title */}
          <h2 className="text-4xl font-bold text-center mb-8 text-blue-600">{poster.title}</h2>

          {/* Poster Sections */}
          <div className="space-y-8">
            {poster.sections.map((section) => (
              <div key={section.id} className="animate-fadeIn">
                {section.type === 'text' && (
                  <div
                    className="p-4 rounded-lg border-2 border-gray-200"
                    style={{
                      fontSize: `${section.fontSize || 16}px`,
                      fontWeight: section.fontWeight || 'normal',
                      color: section.color || '#1f2937',
                      backgroundColor: section.backgroundColor || 'transparent',
                    }}
                  >
                    {section.content}
                  </div>
                )}

                {section.type === 'image' && (
                  <div className="w-full bg-gray-100 rounded-lg p-4 flex items-center justify-center" style={{ height: '300px' }}>
                    <div className="text-center text-gray-500">
                      <div className="text-4xl mb-2">🖼️</div>
                      <p>{section.content}</p>
                    </div>
                  </div>
                )}

                {section.type === 'shape' && (
                  <div className="flex justify-center">
                    <div
                      className="rounded-lg flex items-center justify-center text-white font-bold"
                      style={{
                        width: `${section.width}px`,
                        height: `${section.height}px`,
                        backgroundColor: section.backgroundColor || '#3b82f6',
                      }}
                    >
                      {section.content}
                    </div>
                  </div>
                )}

                {section.type === 'icon' && (
                  <div className="flex justify-center text-6xl">
                    {section.content}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Poster Footer */}
          <div className="mt-12 pt-8 border-t-2 border-gray-200 text-center">
            <p className="text-gray-600 text-sm">
              ICT & New Media Learning Hub © 2024
            </p>
          </div>
        </div>
      </div>

      {/* Download and Print Options */}
      <div className="bg-gray-100 px-8 py-4 flex gap-4 justify-center border-t border-gray-200">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
          📥 Download Poster
        </button>
        <button className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors font-semibold">
          🖨️ Print Poster
        </button>
      </div>
    </div>
  );
};
