
import React, { useState, useEffect } from 'react';
import { AppState, Module, LessonItem } from './types';
import { MODULES_DATA } from './constants';
import ModuleCard from './components/ModuleCard';
import LessonFlashcard from './components/LessonFlashcard';
import { generateEasyQuestion, speakText } from './services/geminiService';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.DASHBOARD);
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [quizQuestion, setQuizQuestion] = useState<{ question: string; answer: boolean } | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [isLoadingQuiz, setIsLoadingQuiz] = useState(false);

  const handleModuleClick = (module: Module) => {
    setSelectedModule(module);
    setCurrentLessonIndex(0);
    setCurrentState(AppState.MODULE_DETAIL);
  };

  const startQuiz = async () => {
    if (!selectedModule) return;
    setIsLoadingQuiz(true);
    setCurrentState(AppState.QUIZ);
    setQuizFeedback(null);
    const randomLesson = selectedModule.lessons[Math.floor(Math.random() * selectedModule.lessons.length)];
    const questionData = await generateEasyQuestion(randomLesson.english);
    setQuizQuestion(questionData);
    setIsLoadingQuiz(false);
  };

  const handleQuizAnswer = (userAnswer: boolean) => {
    if (!quizQuestion) return;
    if (userAnswer === quizQuestion.answer) {
      setQuizFeedback("Correct! You're a superstar! 🌟");
      speakText("Correct! Well done!");
    } else {
      setQuizFeedback("Oops! Let's try again! 🌈");
      speakText("Oh, almost! Try again.");
    }
  };

  const goBack = () => {
    if (currentState === AppState.QUIZ) {
      setCurrentState(AppState.MODULE_DETAIL);
    } else {
      setCurrentState(AppState.DASHBOARD);
      setSelectedModule(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => {
              setCurrentState(AppState.DASHBOARD);
              setSelectedModule(null);
            }}
          >
            <div className="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              L
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">Little Explorers</span>
          </div>
          
          <nav className="flex gap-4">
            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Level: Beginner
            </span>
          </nav>
        </div>
      </header>

      <main className="flex-grow max-w-6xl mx-auto w-full p-4 md:p-8">
        {currentState === AppState.DASHBOARD && (
          <div className="animate-in fade-in duration-500">
            <div className="mb-10 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">What shall we learn today?</h1>
              <p className="text-slate-500 text-lg max-w-2xl mx-auto">Interactive English lessons designed for the little ones (ages 2-5). Pick a world to start exploring!</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {MODULES_DATA.map((module) => (
                <ModuleCard key={module.id} module={module} onClick={handleModuleClick} />
              ))}
            </div>

            <div className="mt-16 bg-blue-600 rounded-[3rem] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="max-w-md">
                  <h2 className="text-3xl font-bold mb-4">Pedagogical Tips for Parents</h2>
                  <ul className="space-y-3 opacity-90">
                    <li className="flex gap-3 items-start">
                      <span className="bg-white/20 w-6 h-6 rounded-full flex items-center justify-center shrink-0">1</span>
                      <p>Keep sessions short (15-20 mins) to maintain focus.</p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="bg-white/20 w-6 h-6 rounded-full flex items-center justify-center shrink-0">2</span>
                      <p>Use "Listen and Practice" - repetition is key for pronunciation!</p>
                    </li>
                    <li className="flex gap-3 items-start">
                      <span className="bg-white/20 w-6 h-6 rounded-full flex items-center justify-center shrink-0">3</span>
                      <p>Contextualize: name house objects while you walk around.</p>
                    </li>
                  </ul>
                </div>
                <div className="hidden md:block w-64 h-64 bg-white/10 rounded-full blur-3xl absolute -right-20 -bottom-20"></div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 max-w-sm">
                  <p className="italic text-lg">"Encouraging your child to try sounds without fear builds lasting confidence in language learning."</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentState === AppState.MODULE_DETAIL && selectedModule && (
          <div className="animate-in slide-in-from-right duration-300">
            <button 
              onClick={goBack}
              className="mb-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              Back to Worlds
            </button>

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-1/2 flex flex-col items-center">
                <div className={`w-full ${selectedModule.color} p-6 rounded-t-3xl text-white`}>
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{selectedModule.icon}</span>
                    <div>
                      <h2 className="text-2xl font-bold">{selectedModule.title}</h2>
                      <p className="opacity-80">Lesson {currentLessonIndex + 1} of {selectedModule.lessons.length}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white p-8 w-full rounded-b-3xl shadow-xl flex flex-col items-center">
                  <LessonFlashcard item={selectedModule.lessons[currentLessonIndex]} />
                  
                  <div className="mt-8 flex gap-4 w-full">
                    <button 
                      disabled={currentLessonIndex === 0}
                      onClick={() => setCurrentLessonIndex(prev => prev - 1)}
                      className="flex-1 py-4 px-6 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 rounded-2xl font-bold transition-all"
                    >
                      Back
                    </button>
                    <button 
                      disabled={currentLessonIndex === selectedModule.lessons.length - 1}
                      onClick={() => setCurrentLessonIndex(prev => prev + 1)}
                      className="flex-1 py-4 px-6 bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-30 rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 space-y-6">
                <div className="bg-white p-6 rounded-3xl shadow-md border border-slate-100">
                  <h3 className="text-xl font-bold text-slate-800 mb-4">Vocabulary in this World</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedModule.lessons.map((lesson, idx) => (
                      <button 
                        key={lesson.id}
                        onClick={() => setCurrentLessonIndex(idx)}
                        className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                          currentLessonIndex === idx 
                          ? 'bg-blue-500 text-white shadow-md' 
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {lesson.english}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-yellow-50 p-6 rounded-3xl border border-yellow-100">
                  <h3 className="text-xl font-bold text-yellow-800 mb-2">Quiz Time! 🚀</h3>
                  <p className="text-yellow-700 mb-4 text-sm">Think you know your stuff? Test your knowledge with a fun mini-quiz generated by AI.</p>
                  <button 
                    onClick={startQuiz}
                    className="w-full py-4 bg-yellow-400 hover:bg-yellow-500 text-yellow-900 font-bold rounded-2xl transition-all shadow-md"
                  >
                    Start AI Quiz
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentState === AppState.QUIZ && (
          <div className="animate-in zoom-in duration-300 flex flex-col items-center max-w-2xl mx-auto">
            <div className="w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-yellow-400">
              <div className="bg-yellow-400 p-8 text-center text-yellow-900">
                <h2 className="text-3xl font-bold">Pop Quiz!</h2>
                <p className="font-medium opacity-80">Answer the question below</p>
              </div>

              <div className="p-10 text-center">
                {isLoadingQuiz ? (
                  <div className="flex flex-col items-center gap-4 py-10">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-slate-500 font-medium">Gemini is thinking of a question...</p>
                  </div>
                ) : quizQuestion ? (
                  <div className="space-y-10">
                    <p className="text-4xl font-bold text-slate-800 leading-tight">
                      "{quizQuestion.question}"
                    </p>

                    {!quizFeedback ? (
                      <div className="grid grid-cols-2 gap-6">
                        <button 
                          onClick={() => handleQuizAnswer(true)}
                          className="py-12 rounded-3xl bg-green-100 hover:bg-green-200 text-green-700 text-4xl font-bold transition-all transform hover:scale-105"
                        >
                          YES
                        </button>
                        <button 
                          onClick={() => handleQuizAnswer(false)}
                          className="py-12 rounded-3xl bg-red-100 hover:bg-red-200 text-red-700 text-4xl font-bold transition-all transform hover:scale-105"
                        >
                          NO
                        </button>
                      </div>
                    ) : (
                      <div className="animate-in bounce-in duration-500">
                        <p className="text-3xl font-bold text-blue-600 mb-8">{quizFeedback}</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                          <button 
                            onClick={startQuiz}
                            className="flex-1 py-4 bg-blue-500 text-white font-bold rounded-2xl shadow-lg"
                          >
                            New Question
                          </button>
                          <button 
                            onClick={goBack}
                            className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl"
                          >
                            Return to Lessons
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p>Could not load question. Try again.</p>
                )}
              </div>
            </div>
            
            <button 
              onClick={goBack}
              className="mt-8 text-slate-500 underline font-medium"
            >
              Cancel and go back
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 mt-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                L
              </div>
              <span className="text-lg font-bold tracking-tight">Little Explorers</span>
            </div>
            <p className="text-sm leading-relaxed">
              Making English learning fun and intuitive for kids. Using the power of AI to create personalized educational experiences.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Modules</h4>
            <ul className="space-y-2 text-sm">
              <li>My Identity & Body</li>
              <li>Colors & Clothes</li>
              <li>Home & Toys</li>
              <li>Healthy Food</li>
              <li>Skills & Fun</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Quick Tip</h4>
            <p className="text-sm italic">
              "Research shows that children who play while learning retain up to 30% more information. Don't forget to jump, clap, and sing!"
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          © 2024 Little Explorers Educational App. Powered by Gemini.
        </div>
      </footer>
    </div>
  );
};

export default App;
