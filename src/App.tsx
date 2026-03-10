import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Coffee, 
  Cpu, 
  Leaf, 
  Database, 
  Zap, 
  Layers, 
  Layout, 
  Binary, 
  ChevronRight, 
  MessageSquare,
  X,
  Send,
  Loader2,
  BookOpen,
  Sparkles,
  Heart,
  Lightbulb,
  Menu,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { CATEGORIES, MOCK_QUESTIONS } from './constants';
import { Question } from './types';
import { cn } from './utils';
import { askGemini } from './services/geminiService';
import { MockInterview } from './components/MockInterview';

const ICON_MAP: Record<string, any> = {
  Coffee,
  Cpu,
  Leaf,
  Database,
  Zap,
  Layers,
  Layout,
  Binary,
  Heart,
  Lightbulb,
  Trophy,
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('java-core');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('java-interview-favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [isMockInterviewOpen, setIsMockInterviewOpen] = useState(false);
  const [mockQuestions, setMockQuestions] = useState<Question[]>([]);
  const [mockQuestionCount, setMockQuestionCount] = useState<number>(10);

  useEffect(() => {
    localStorage.setItem('java-interview-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const filteredQuestions = useMemo(() => {
    return MOCK_QUESTIONS.filter(q => {
      const matchesCategory = 
        selectedCategory === 'all' ? true :
        selectedCategory === 'favorites' ? favorites.includes(q.id) :
        q.category === selectedCategory;
      const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           q.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesDifficulty = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;
      return matchesCategory && matchesSearch && matchesDifficulty;
    });
  }, [selectedCategory, searchQuery, favorites, selectedDifficulty]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    MOCK_QUESTIONS.forEach(q => {
      counts[q.category] = (counts[q.category] || 0) + 1;
    });
    counts['all'] = MOCK_QUESTIONS.length;
    counts['favorites'] = favorites.length;
    return counts;
  }, [favorites]);

  const handleAskAI = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!aiMessage.trim()) return;

    const userMsg = aiMessage;
    setChatHistory(prev => [...prev, { role: 'user', content: userMsg }]);
    setAiMessage('');
    setIsTyping(true);

    const response = await askGemini(userMsg);
    setChatHistory(prev => [...prev, { role: 'ai', content: response || 'No response' }]);
    setIsTyping(false);
  };

  const startMockInterview = () => {
    // Pick questions from the current category, favorites, or all
    let pool: Question[] = [];
    
    if (selectedCategory === 'favorites') {
      pool = MOCK_QUESTIONS.filter(q => favorites.includes(q.id));
    } else if (selectedCategory === 'all') {
      pool = [...MOCK_QUESTIONS];
    } else {
      pool = MOCK_QUESTIONS.filter(q => q.category === selectedCategory);
    }
    
    if (pool.length === 0) {
      alert('当前分类下没有题目，无法开始面试。');
      return;
    }

    // Shuffle and select unique questions by title
    const uniqueByTitle = Array.from(new Map(pool.map(q => [q.title, q])).values());
    const shuffled = [...uniqueByTitle].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, mockQuestionCount);
    
    // Progressive difficulty: Easy -> Medium -> Hard
    const difficultyOrder: Record<string, number> = { 'Easy': 1, 'Medium': 2, 'Hard': 3 };
    const sorted = [...selected].sort((a, b) => 
      (difficultyOrder[a.difficulty] || 0) - (difficultyOrder[b.difficulty] || 0)
    );
    
    setMockQuestions(sorted);
    setIsMockInterviewOpen(true);
  };

  return (
    <div className="flex h-screen bg-zinc-50 overflow-hidden relative">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-zinc-900/40 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex w-64 border-r border-zinc-200 bg-white flex-col">
        <div className="p-6 border-b border-zinc-100">
          <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
            <BookOpen className="w-6 h-6" />
            <span>Java面试宝典</span>
          </div>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon];
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  selectedCategory === cat.id 
                    ? "bg-indigo-50 text-indigo-700" 
                    : "text-zinc-600 hover:bg-zinc-100"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 text-left">{cat.name}</span>
                <span className={cn(
                  "text-[10px] font-mono px-1.5 py-0.5 rounded-md",
                  selectedCategory === cat.id ? "bg-indigo-100/50" : "bg-zinc-100 text-zinc-400"
                )}>
                  {categoryCounts[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-100 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">题目数量</span>
            <div className="flex bg-zinc-100 p-0.5 rounded-lg">
              {[5, 10, 15].map(count => (
                <button
                  key={count}
                  onClick={() => setMockQuestionCount(count)}
                  className={cn(
                    "px-2 py-1 rounded-md text-[10px] font-bold transition-all",
                    mockQuestionCount === count ? "bg-white text-indigo-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                  )}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>
          <button 
            onClick={startMockInterview}
            className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
          >
            <Trophy className="w-4 h-4" />
            开始模拟面试
          </button>
          <button 
            onClick={() => setIsAIChatOpen(true)}
            className="w-full flex items-center justify-center gap-2 bg-zinc-900 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200"
          >
            <Sparkles className="w-4 h-4" />
            AI 面试助手
          </button>
        </div>
      </aside>

      {/* Sidebar (Mobile Drawer) */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 w-72 bg-white z-50 flex flex-col shadow-2xl md:hidden"
          >
            <div className="p-6 border-b border-zinc-100 flex justify-between items-center">
              <div className="flex items-center gap-2 text-indigo-600 font-bold text-xl">
                <BookOpen className="w-6 h-6" />
                <span>Java面试宝典</span>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-zinc-100 rounded-full">
                <X className="w-5 h-5 text-zinc-500" />
              </button>
            </div>
            
            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {CATEGORIES.map((cat) => {
                const Icon = ICON_MAP[cat.icon];
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setIsSidebarOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      selectedCategory === cat.id 
                        ? "bg-indigo-50 text-indigo-700" 
                        : "text-zinc-600 hover:bg-zinc-100"
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="flex-1 text-left">{cat.name}</span>
                    <span className={cn(
                      "text-[10px] font-mono px-1.5 py-0.5 rounded-md",
                      selectedCategory === cat.id ? "bg-indigo-100/50" : "bg-zinc-100 text-zinc-400"
                    )}>
                      {categoryCounts[cat.id] || 0}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="p-4 border-t border-zinc-100 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">题目数量</span>
                <div className="flex bg-zinc-100 p-0.5 rounded-lg">
                  {[5, 10, 15].map(count => (
                    <button
                      key={count}
                      onClick={() => setMockQuestionCount(count)}
                      className={cn(
                        "px-2 py-1 rounded-md text-[10px] font-bold transition-all",
                        mockQuestionCount === count ? "bg-white text-indigo-600 shadow-sm" : "text-zinc-400 hover:text-zinc-600"
                      )}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => {
                  startMockInterview();
                  setIsSidebarOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-all"
              >
                <Trophy className="w-4 h-4" />
                开始模拟面试
              </button>
              <button 
                onClick={() => {
                  setIsAIChatOpen(true);
                  setIsSidebarOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 bg-zinc-900 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                AI 面试助手
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-auto md:h-16 border-b border-zinc-200 bg-white flex flex-col md:flex-row items-center px-4 md:px-8 py-3 md:py-0 gap-3 md:justify-between">
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 hover:bg-zinc-100 rounded-lg md:hidden"
            >
              <Menu className="w-6 h-6 text-zinc-600" />
            </button>
            
            <div className="relative flex-1 md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                placeholder="搜索题目、标签..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-zinc-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-xl text-sm transition-all outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 no-scrollbar">
            <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-xl shrink-0">
              {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={cn(
                    "px-3 md:px-4 py-1.5 rounded-lg text-[10px] md:text-xs font-medium transition-all whitespace-nowrap",
                    selectedDifficulty === diff
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-zinc-500 hover:text-zinc-700"
                  )}
                >
                  {diff === 'All' ? '全部' : 
                   diff === 'Easy' ? '简单' : 
                   diff === 'Medium' ? '中等' : '困难'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4 shrink-0 ml-auto md:ml-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] md:text-xs text-zinc-400 font-medium uppercase tracking-wider whitespace-nowrap">
                  {CATEGORIES.find(c => c.id === selectedCategory)?.name}
                </span>
                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-bold font-mono border border-indigo-100">
                  {filteredQuestions.length}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Question List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredQuestions.length > 0 ? (
              filteredQuestions.map((q) => (
                <motion.div
                  layoutId={q.id}
                  key={q.id}
                  onClick={() => setSelectedQuestion(q)}
                  className="bg-white p-6 rounded-2xl border border-zinc-200 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all cursor-pointer group relative"
                >
                  <button
                    onClick={(e) => toggleFavorite(q.id, e)}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-zinc-100 transition-colors z-10"
                  >
                    <Heart className={cn(
                      "w-5 h-5 transition-colors",
                      favorites.includes(q.id) ? "fill-rose-500 text-rose-500" : "text-zinc-300"
                    )} />
                  </button>
                  <div className="flex justify-between items-start mb-3 pr-8">
                    <h3 className="text-lg font-semibold text-zinc-900 group-hover:text-indigo-600 transition-colors">
                      {q.title}
                    </h3>
                    <span className={cn(
                      "px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-tighter",
                      q.difficulty === 'Easy' ? "bg-emerald-50 text-emerald-600" :
                      q.difficulty === 'Medium' ? "bg-amber-50 text-amber-600" :
                      "bg-rose-50 text-rose-600"
                    )}>
                      {q.difficulty}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {q.tags.map(tag => (
                      <span key={tag} className="text-xs text-zinc-400 bg-zinc-100 px-2 py-0.5 rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-20">
                <div className="bg-zinc-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-zinc-400" />
                </div>
                <p className="text-zinc-500">没找到相关题目，换个关键词试试？</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Question Detail Modal */}
      <AnimatePresence>
        {selectedQuestion && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedQuestion(null)}
              className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm"
            />
            <motion.div
              layoutId={selectedQuestion.id}
              className="relative w-full max-w-3xl bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] md:max-h-[90vh]"
            >
              <div className="p-4 md:p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h2 className="text-lg md:text-xl font-bold text-zinc-900 leading-tight">{selectedQuestion.title}</h2>
                    <button
                      onClick={() => toggleFavorite(selectedQuestion.id)}
                      className="p-2 rounded-full hover:bg-zinc-200 transition-colors shrink-0"
                    >
                      <Heart className={cn(
                        "w-5 h-5 transition-colors",
                        favorites.includes(selectedQuestion.id) ? "fill-rose-500 text-rose-500" : "text-zinc-400"
                      )} />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedQuestion.tags.map(tag => (
                      <span key={tag} className="text-[10px] md:text-xs text-zinc-500">#{tag}</span>
                    ))}
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedQuestion(null)}
                  className="p-2 hover:bg-zinc-200 rounded-full transition-colors shrink-0 ml-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5 md:p-8">
                <div className="markdown-body text-sm md:text-base">
                  <Markdown>{selectedQuestion.answer}</Markdown>
                </div>
              </div>
              <div className="p-4 md:p-6 border-t border-zinc-100 bg-zinc-50/50 flex justify-end gap-3">
                <button 
                  onClick={() => {
                    setAiMessage(`请详细解释一下：${selectedQuestion.title}`);
                    setIsAIChatOpen(true);
                    setSelectedQuestion(null);
                  }}
                  className="w-full md:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  AI 详解
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Chat Drawer */}
      <AnimatePresence>
        {isAIChatOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAIChatOpen(false)}
              className="fixed inset-0 z-40 bg-zinc-900/20 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-50 shadow-2xl border-l border-zinc-200 flex flex-col"
            >
              <div className="p-4 md:p-6 border-b border-zinc-100 flex justify-between items-center bg-zinc-900 text-white">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold text-sm md:text-base">AI 面试助手</span>
                </div>
                <button onClick={() => setIsAIChatOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-zinc-50">
                {chatHistory.length === 0 && (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-16 h-16 bg-indigo-100 rounded-3xl flex items-center justify-center mx-auto">
                      <MessageSquare className="w-8 h-8 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="font-bold text-zinc-900">你好！我是你的AI面试官</h4>
                      <p className="text-xs md:text-sm text-zinc-500 mt-1">你可以问我任何Java相关的问题，或者让我帮你模拟面试。</p>
                    </div>
                    <div className="grid grid-cols-1 gap-2 pt-4">
                      {[
                        "什么是Java的反射机制？",
                        "解释一下Spring的AOP原理",
                        "给我出几道JVM相关的面试题",
                        "如何优化MySQL的大表查询？"
                      ].map(q => (
                        <button 
                          key={q}
                          onClick={() => {
                            setAiMessage(q);
                          }}
                          className="text-left px-4 py-2.5 bg-white border border-zinc-200 rounded-xl text-xs text-zinc-600 hover:border-indigo-500 hover:text-indigo-600 transition-all"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {chatHistory.map((msg, i) => (
                  <div key={i} className={cn(
                    "flex flex-col max-w-[90%] md:max-w-[85%]",
                    msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}>
                    <div className={cn(
                      "px-4 py-3 rounded-2xl text-sm shadow-sm",
                      msg.role === 'user' 
                        ? "bg-indigo-600 text-white rounded-tr-none" 
                        : "bg-white border border-zinc-200 text-zinc-800 rounded-tl-none"
                    )}>
                      {msg.role === 'ai' ? (
                        <div className="markdown-body text-xs md:text-sm">
                          <Markdown>{msg.content}</Markdown>
                        </div>
                      ) : msg.content}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex items-center gap-2 text-zinc-400 text-xs">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    AI 正在思考中...
                  </div>
                )}
              </div>

              <form onSubmit={handleAskAI} className="p-4 bg-white border-t border-zinc-100">
                <div className="relative">
                  <input
                    type="text"
                    value={aiMessage}
                    onChange={(e) => setAiMessage(e.target.value)}
                    placeholder="输入你的问题..."
                    className="w-full pl-4 pr-12 py-3 bg-zinc-100 border-transparent focus:bg-white focus:border-indigo-500 rounded-2xl text-sm outline-none transition-all"
                  />
                  <button 
                    type="submit"
                    disabled={!aiMessage.trim() || isTyping}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-indigo-600 text-white rounded-xl disabled:opacity-50 hover:bg-indigo-700 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMockInterviewOpen && (
          <MockInterview 
            isOpen={isMockInterviewOpen} 
            onClose={() => setIsMockInterviewOpen(false)} 
            questions={mockQuestions}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
