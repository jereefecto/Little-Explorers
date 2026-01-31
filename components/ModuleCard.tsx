
import React from 'react';
import { Module } from '../types';

interface ModuleCardProps {
  module: Module;
  onClick: (module: Module) => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick }) => {
  return (
    <button
      onClick={() => onClick(module)}
      className="flex flex-col items-center p-6 bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 text-left w-full group overflow-hidden relative border-4 border-transparent hover:border-slate-200"
    >
      <div className={`w-20 h-20 ${module.color} rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-md group-hover:scale-110 transition-transform`}>
        {module.icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 mb-2">{module.title}</h3>
      <p className="text-slate-500 text-sm">{module.description}</p>
      
      <div className="mt-4 flex gap-2 overflow-hidden w-full opacity-60">
        {module.lessons.slice(0, 3).map(l => (
          <span key={l.id} className="text-xs bg-slate-100 px-2 py-1 rounded-full whitespace-nowrap">
            {l.english}
          </span>
        ))}
      </div>
      
      <div className={`absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity`}>
        <div className={`w-3 h-3 rounded-full ${module.color}`}></div>
      </div>
    </button>
  );
};

export default ModuleCard;
