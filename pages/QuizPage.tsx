
import React, { useEffect, useState, useRef } from 'react';
import { INITIAL_TIME } from '../constants';
import { AppState, Question } from '../types';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { UI_STRINGS } from '../translations';

interface QuizPageProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  questions: Question[];
  onNext: () => void;
  onPrev: () => void;
  onAnswer: (id: number, idx: number) => void;
}

const QuizPage: React.FC<QuizPageProps> = ({ state, setState, questions, onNext, onPrev, onAnswer }) => {
  const t = UI_STRINGS[state.language];
  const [showModal10, setShowModal10] = useState(false);
  const [showModal20, setShowModal20] = useState(false);
  const [lastSelectedIdx, setLastSelectedIdx] = useState<number | null>(null);

  const currentQuestion = questions[state.currentQuestionIndex];
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (state.currentQuestionIndex === 10) setShowModal10(true);
    if (state.currentQuestionIndex === 20) setShowModal20(true);
    setLastSelectedIdx(null);
  }, [state.currentQuestionIndex]);

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = window.setInterval(() => {
      setState(prev => {
        if (!questions[prev.currentQuestionIndex]) return prev;
        const currentId = questions[prev.currentQuestionIndex].id;
        const newTime = Math.max(0, (prev.timeRemaining[currentId] || INITIAL_TIME) - 1);
        if (newTime === 0) setTimeout(() => onNext(), 100);
        return { ...prev, timeRemaining: { ...prev.timeRemaining, [currentId]: newTime } };
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [state.currentQuestionIndex, onNext, setState, questions]);

  if (!currentQuestion) return null;

  const handleAnswerClick = (idx: number) => {
    setLastSelectedIdx(idx);
    onAnswer(currentQuestion.id, idx);
  };

  const progress = ((state.currentQuestionIndex + 1) / questions.length) * 100;
  const currentTime = state.timeRemaining[currentQuestion.id] ?? INITIAL_TIME;

  const categoryLabels: Record<string, string> = {
    logic: state.language === 'pt' ? 'Lógica Dedutiva' : 'Deductive Logic',
    math: state.language === 'pt' ? 'Raciocínio Quantitativo' : 'Quantitative Reasoning',
    spatial: state.language === 'pt' ? 'Inteligência Espacial' : 'Spatial Intelligence',
    verbal: state.language === 'pt' ? 'Verbal' : 'Verbal'
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 min-h-screen flex flex-col">
      <div className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-indigo-400 font-bold uppercase tracking-widest text-[10px]">{t.quizQuestion}</span>
            <h2 className="text-3xl font-bold font-lexend">{state.currentQuestionIndex + 1} <span className="text-slate-600 text-xl font-normal">{t.quizOf} {questions.length}</span></h2>
          </div>
          <div className={`text-2xl font-mono font-bold ${currentTime <= 5 ? 'text-red-500 scale-110 animate-pulse' : 'text-indigo-400'}`}>
            00:{currentTime.toString().padStart(2, '0')}
          </div>
        </div>
        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 transition-all duration-700 shadow-[0_0_15px_rgba(79,70,229,0.4)]" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div key={currentQuestion.id} className="flex-1 glass rounded-3xl p-8 lg:p-12 mb-8 flex flex-col justify-center animate-question-enter">
        <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">
          {categoryLabels[currentQuestion.category] || currentQuestion.category}
        </span>
        <h3 className="text-2xl lg:text-3xl font-bold mb-10 leading-snug">{currentQuestion.text}</h3>
        <div className="grid gap-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = state.responses[currentQuestion.id] === idx;
            return (
              <button key={idx} onClick={() => handleAnswerClick(idx)} className={`flex items-center p-5 rounded-2xl border-2 text-left transition-all ${isSelected ? 'bg-indigo-600/10 border-indigo-600 text-white shadow-xl' : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-white'}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold mr-4 ${isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>{String.fromCharCode(65 + idx)}</div>
                <span className="text-lg font-medium">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-between gap-4 py-4 px-4 rounded-2xl border border-white/5 glass">
        <Button variant="ghost" onClick={onPrev} disabled={state.currentQuestionIndex === 0}>{t.quizPrev}</Button>
        <div className="flex gap-4">
          <Button variant="outline" onClick={onNext}>{t.quizSkip}</Button>
          <Button variant="primary" className="px-10" onClick={onNext}>
            {state.currentQuestionIndex === questions.length - 1 ? t.quizFinish : t.quizNext}
          </Button>
        </div>
      </div>

      <Modal
        isOpen={showModal10}
        title={t.modal10Title}
        message={t.modal10Msg}
        buttonText={t.modal10Btn}
        onClose={() => setShowModal10(false)}
      />
      <Modal
        isOpen={showModal20}
        title={t.modal20Title}
        message={t.modal20Msg}
        buttonText={t.modal20Btn}
        onClose={() => setShowModal20(false)}
      />
    </div>
  );
};

export default QuizPage;
