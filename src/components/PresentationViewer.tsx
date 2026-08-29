import React, { useState } from 'react';
import { Slide } from '@/types';
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi';

interface PresentationViewerProps {
  slides: Slide[];
  className?: string;
}

export const PresentationViewer: React.FC<PresentationViewerProps> = ({ slides, className = '' }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const slide = slides[currentSlide];

  const handlePrevious = () => {
    setCurrentSlide(Math.max(0, currentSlide - 1));
  };

  const handleNext = () => {
    setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1));
  };

  const slideContent = (
    <div className={`bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-lg flex flex-col justify-between min-h-96 ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''}`}>
      {/* Slide Content */}
      <div>
        <h1 className="text-4xl font-bold mb-6">{slide.title}</h1>
        <p className="text-lg leading-relaxed mb-4">{slide.content}</p>

        {/* Bullets */}
        {slide.bullets && slide.bullets.length > 0 && (
          <ul className="list-disc list-inside space-y-2 mt-4">
            {slide.bullets.map((bullet, index) => (
              <li key={index} className="text-lg">
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Slide Image */}
      {slide.image && (
        <div className="mt-6 flex justify-center">
          <div className="text-6xl">{slide.image}</div>
        </div>
      )}

      {/* Slide Number */}
      <div className="mt-8 text-right">
        <p className="text-sm opacity-75">Slide {currentSlide + 1} of {slides.length}</p>
      </div>
    </div>
  );

  return (
    <div className={`${className}`}>
      <div className={isFullscreen ? '' : 'bg-white rounded-lg shadow-lg overflow-hidden'}>
        {slideContent}

        {/* Controls */}
        {!isFullscreen && (
          <div className="bg-gray-100 p-4 flex items-center justify-between border-t border-gray-200">
            <button
              onClick={handlePrevious}
              disabled={currentSlide === 0}
              className="p-2 hover:bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <FiChevronLeft size={24} />
            </button>

            {/* Slide Indicators */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide ? 'bg-blue-600 w-6' : 'bg-gray-300 w-2'
                  }`}
                ></button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <FiMaximize2 size={20} />
              </button>
              <button
                onClick={handleNext}
                disabled={currentSlide === slides.length - 1}
                className="p-2 hover:bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <FiChevronRight size={24} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Exit */}
      {isFullscreen && (
        <button
          onClick={() => setIsFullscreen(false)}
          className="fixed top-4 right-4 bg-white text-blue-600 p-3 rounded-lg shadow-lg z-50 hover:bg-gray-100 transition-colors"
        >
          ✕ Exit
        </button>
      )}
    </div>
  );
};
