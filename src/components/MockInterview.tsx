import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Send, 
  Loader2, 
  Trophy, 
  RotateCcw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Markdown from 'react-markdown';
import { Question } from '../types';
import { evaluateAnswer } from '../services/geminiService';
import { cn } from '../utils';

interface MockInterviewProps {
  isOpen: boolean;
  onClose: () => void;
  questions: Question[];
}

export const MockInterview: React.FC<MockInterviewProps> = ({ isOpen, onClose, questions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [feedbacks, setFeedbacks] = useState<Record<string, string>>({});
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswers[currentQuestion.id]?.trim() || isEvaluating) return;

    setIsEvaluating(true);
    const feedback = await evaluateAnswer(
      currentQuestion.title,
      currentQuestion.answer,
      userAnswers[currentQuestion.id]
    );
    setFeedbacks(prev => ({ ...prev, [currentQuestion.id]: feedback }));
    setIsEvaluating(false);
  };

  const reset = () => {
    setCurrentIndex(0);
    setUserAnswers({});
    setFeedbacks({});
    setIsFinished(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-zinc-900/60 backdrop-blur-md"
      />
      
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-4xl bg-white md:rounded-3xl shadow-2xl overflow-hidden flex flex-col h-full md:h-auto md:max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-900 text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-500 p-1.5 md:p-2 rounded-lg md:rounded-xl">
              <Trophy className="w-4 h-4 md:w-5 md:h-5" />
            </div>
            <div>
              <h2 className="font-bold text-sm md:text-base">模拟面试模式</h2>
              <p className="text-[9px] md:text-[10px] text-zinc-400 uppercase tracking-widest">
                {isFinished ? '面试结束' : `问题 ${currentIndex + 1} / ${questions.length}`}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-10 bg-zinc-50">
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentIndex}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-8"
              >
                {/* Question Card */}
                <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl border border-zinc-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-3 md:mb-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[9px] md:text-[10px] font-bold uppercase",
                      currentQuestion.difficulty === 'Easy' ? "bg-emerald-50 text-emerald-600" :
                      currentQuestion.difficulty === 'Medium' ? "bg-amber-50 text-amber-600" :
                      "bg-rose-50 text-rose-600"
                    )}>
                      {currentQuestion.difficulty}
                    </span>
                    <span className="text-[10px] md:text-xs text-zinc-400">{currentQuestion.category}</span>
                  </div>
                  <h3 className="text-lg md:text-2xl font-bold text-zinc-900 leading-tight">
                    {currentQuestion.title}
                  </h3>
                </div>

                {/* Answer Area */}
                <div className="space-y-3 md:space-y-4">
                  <label className="block text-sm font-semibold text-zinc-700 ml-1">
                    你的回答：
                  </label>
                  <textarea
                    value={userAnswers[currentQuestion.id] || ''}
                    onChange={(e) => setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                    placeholder="请在这里输入你的回答..."
                    className="w-full h-40 md:h-48 p-4 md:p-6 bg-white border border-zinc-200 rounded-2xl md:rounded-3xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all resize-none text-zinc-800 shadow-sm text-sm md:text-base"
                  />
                  
                  <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
                    <div className="flex gap-2">
                       <button
                        onClick={handlePrev}
                        disabled={currentIndex === 0}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 text-zinc-600 bg-zinc-100 md:bg-transparent hover:bg-zinc-200 rounded-xl disabled:opacity-30 transition-all text-sm"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        上一个
                      </button>
                    </div>
                    
                    <div className="flex gap-2 md:gap-3">
                      <button
                        onClick={handleSubmitAnswer}
                        disabled={!userAnswers[currentQuestion.id]?.trim() || isEvaluating}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 bg-zinc-900 text-white rounded-xl font-medium hover:bg-zinc-800 disabled:opacity-50 transition-all shadow-lg shadow-zinc-200 text-sm"
                      >
                        {isEvaluating ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="hidden md:inline">AI 评价中...</span>
                            <span className="md:hidden">评价中</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            提交评价
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleNext}
                        className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 md:px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 text-sm"
                      >
                        {currentIndex === questions.length - 1 ? '查看总结' : '下一个'}
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Feedback Area */}
                <AnimatePresence>
                  {feedbacks[currentQuestion.id] && (
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="bg-indigo-50/50 border border-indigo-100 p-5 md:p-8 rounded-2xl md:rounded-3xl space-y-3 md:space-y-4"
                    >
                      <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm md:text-base">
                        <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
                        AI 面试官评价
                      </div>
                      <div className="markdown-body text-xs md:text-sm text-zinc-800">
                        <Markdown>{feedbacks[currentQuestion.id]}</Markdown>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-6 md:py-10 space-y-6 md:space-y-8"
              >
                <div className="w-20 h-20 md:w-24 md:h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto text-indigo-600">
                  <Trophy className="w-10 h-10 md:w-12 md:h-12" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-zinc-900">恭喜完成模拟面试！</h2>
                  <p className="text-sm md:text-zinc-500 mt-2">你已经完成了 {questions.length} 道面试题的练习。</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 max-w-2xl mx-auto">
                  <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-zinc-200 text-left">
                    <div className="text-[10px] md:text-xs text-zinc-400 uppercase font-bold mb-1">完成题目</div>
                    <div className="text-xl md:text-2xl font-bold text-zinc-900">{questions.length} / {questions.length}</div>
                  </div>
                  <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl border border-zinc-200 text-left">
                    <div className="text-[10px] md:text-xs text-zinc-400 uppercase font-bold mb-1">AI 评价数</div>
                    <div className="text-xl md:text-2xl font-bold text-zinc-900">{Object.keys(feedbacks).length}</div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-center gap-3 md:gap-4">
                  <button
                    onClick={reset}
                    className="flex items-center justify-center gap-2 px-8 py-3.5 bg-zinc-100 text-zinc-900 rounded-xl md:rounded-2xl font-bold hover:bg-zinc-200 transition-all text-sm md:text-base"
                  >
                    <RotateCcw className="w-5 h-5" />
                    重新开始
                  </button>
                  <button
                    onClick={onClose}
                    className="flex items-center justify-center gap-2 px-8 py-3.5 bg-indigo-600 text-white rounded-xl md:rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 text-sm md:text-base"
                  >
                    退出面试
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
