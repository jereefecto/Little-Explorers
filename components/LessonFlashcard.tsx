
import React, { useState } from 'react';
import { LessonItem } from '../types';
import { speakText } from '../services/geminiService';

interface LessonFlashcardProps {
  item: LessonItem;
}

const LessonFlashcard: React.FC<LessonFlashcardProps> = ({ item }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = async (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSpeaking(true);
    await speakText(item.english);
    setIsSpeaking(false);
  };

  return (
    <div 
      className="perspective-1000 w-full max-w-sm h-96 cursor-pointer group"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-xl flex flex-col overflow-hidden border-8 border-white">
          <img 
            src={item.imageUrl} 
            alt={item.english} 
            className="w-full h-2/3 object-cover rounded-t-2xl"
          />
          <div className="p-6 flex flex-col items-center justify-center flex-grow">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">{item.english}</h2>
            <button 
              onClick={handleSpeak}
              disabled={isSpeaking}
              className={`p-3 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors ${isSpeaking ? 'animate-pulse' : ''}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            </button>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-blue-500 rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-white border-8 border-blue-400">
          <span className="text-xl opacity-80 mb-2">In Spanish:</span>
          <h2 className="text-5xl font-bold text-center">{item.spanish}</h2>
          <div className="mt-12 p-4 bg-white/20 rounded-2xl text-center">
            <p className="text-sm italic">Click to see the image again!</p>
          </div>
        </div>
      </div>
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .backface-hidden { backface-visibility: hidden; }
        .transform-style-3d { transform-style: preserve-3d; }
        .rotate-y-180 { transform: rotateY(180deg); }
      `}</style>
    </div>
  );
};

export default LessonFlashcard;
