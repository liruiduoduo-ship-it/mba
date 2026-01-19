
import React, { useState, useEffect } from 'react';
import { ALL_COURSES, COLORS } from './constants';
import { CourseType, AppState } from './types';
import CourseItem from './components/CourseItem';
import CreditSummary from './components/CreditSummary';
import MonthCalendar from './components/MonthCalendar';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    user: null,
    userName: localStorage.getItem('mba_user_name') || '',
    selectedIds: JSON.parse(localStorage.getItem('mba_selected_ids') || '[]'),
    isViewerMode: false,
    viewerTargetName: '',
  });

  const [showLoginModal, setShowLoginModal] = useState(!localStorage.getItem('mba_user_name'));

  // Initialize selected IDs if empty
  useEffect(() => {
    if (state.selectedIds.length === 0) {
      const defaultIds = ALL_COURSES
        .filter(c => c.type === CourseType.COMPULSORY || c.type === CourseType.CORE)
        .map(c => c.id);
      updateState({ selectedIds: defaultIds });
    }
  }, []);

  // Handle Share Links
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sharedId = urlParams.get('share');
    if (sharedId) {
      setState(prev => ({
        ...prev,
        isViewerMode: true,
        viewerTargetName: '同学'
      }));
    }
  }, []);

  // Persistence
  useEffect(() => {
    if (!state.isViewerMode) {
      localStorage.setItem('mba_selected_ids', JSON.stringify(state.selectedIds));
      if (state.userName) localStorage.setItem('mba_user_name', state.userName);
    }
  }, [state.selectedIds, state.userName, state.isViewerMode]);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const handleToggleCourse = (id: string) => {
    if (state.isViewerMode) return;
    setState(prev => {
      const selectedIds = prev.selectedIds.includes(id)
        ? prev.selectedIds.filter(x => x !== id)
        : [...prev.selectedIds, id];
      return { ...prev, selectedIds };
    });
  };

  const handleToggleCategory = (type: CourseType) => {
    if (state.isViewerMode) return;
    const categoryIds = ALL_COURSES.filter(c => c.type === type).map(c => c.id);
    const isAllSelected = categoryIds.every(id => state.selectedIds.includes(id));
    
    setState(prev => {
      let nextIds;
      if (isAllSelected) {
        // If all in this category are selected, remove them all
        nextIds = prev.selectedIds.filter(id => !categoryIds.includes(id));
      } else {
        // Otherwise, ensure all in this category are added
        nextIds = Array.from(new Set([...prev.selectedIds, ...categoryIds]));
      }
      return { ...prev, selectedIds: nextIds };
    });
  };

  const selectedCourses = ALL_COURSES.filter(c => state.selectedIds.includes(c.id));

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-hidden bg-[#f8fafc]">
      {/* Sidebar */}
      <aside className="w-full lg:w-[400px] bg-white border-r border-slate-200 flex flex-col shadow-xl z-20">
        <div className="p-6 border-b border-slate-100 bg-white/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-black text-slate-800 tracking-tight leading-none">果壳排课小助手</h1>
              <p className="text-[10px] text-slate-400 font-bold uppercase mt-2 tracking-widest">2025-2026 SPRING TERM</p>
            </div>
            <button 
              onClick={() => {
                const url = `${window.location.origin}${window.location.pathname}?share=${Math.random().toString(36).substr(2, 9)}`;
                navigator.clipboard.writeText(url);
                alert('分享链接已复制到剪贴板！');
              }}
              className="p-2.5 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-all shadow-sm"
              title="分享我的课表"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
          </div>

          <CreditSummary selectedCourses={selectedCourses} />

          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/50">
            <p className="text-[9px] text-slate-400 mb-2 font-bold uppercase tracking-tight">提示：点击下方标签一键全选/取消对应类别</p>
            <div className="flex flex-wrap gap-2">
              {(Object.values(CourseType)).map(type => {
                const categoryIds = ALL_COURSES.filter(c => c.type === type).map(c => c.id);
                const isAllSelected = categoryIds.length > 0 && categoryIds.every(id => state.selectedIds.includes(id));
                const color = COLORS[type];
                
                return (
                  <button 
                    key={type}
                    onClick={() => handleToggleCategory(type)}
                    style={isAllSelected ? { backgroundColor: color, color: 'white', borderColor: color } : {}}
                    className={`px-3 py-1.5 border text-[10px] font-bold rounded-lg shadow-sm transition-all duration-200 ${
                      isAllSelected 
                        ? 'border-transparent shadow-md' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {type} {isAllSelected ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-3">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
            课程列表 <span className="h-[1px] flex-1 bg-slate-100"></span>
          </h2>
          {ALL_COURSES.map(course => (
            <CourseItem 
              key={course.id}
              course={course}
              isSelected={state.selectedIds.includes(course.id)}
              isViewerMode={state.isViewerMode}
              onToggle={handleToggleCourse}
            />
          ))}
        </div>
      </aside>

      {/* Main Content / Calendar */}
      <main className="flex-1 overflow-y-auto bg-slate-50 relative">
        {state.isViewerMode && (
          <div className="sticky top-0 z-50 bg-amber-500 text-white text-[11px] font-bold py-2 text-center shadow-lg flex justify-center items-center gap-4">
            <span>正在查看 {state.viewerTargetName} 的课表 (只读模式)</span>
            <button 
              onClick={() => window.location.href = window.location.pathname}
              className="bg-white/20 px-2 py-0.5 rounded hover:bg-white/30 transition-all"
            >
              返回我的
            </button>
          </div>
        )}

        <div className="p-8 lg:p-12 max-w-7xl mx-auto">
          {[2, 3, 4, 5, 6, 7].map(month => (
            <MonthCalendar 
              key={month}
              year={2026}
              month={month}
              courses={ALL_COURSES}
              selectedIds={state.selectedIds}
            />
          ))}
        </div>
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-10 text-center animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-4xl">🎓</div>
            <h2 className="text-2xl font-black text-slate-800 mb-2">果壳排课小助手</h2>
            <p className="text-slate-500 mb-8 leading-relaxed text-sm">输入您的姓名，我们将为您持久保存您的 MBA 2025-2026 春季学期课表。</p>
            <input 
              type="text" 
              placeholder="您的姓名"
              className="w-full px-5 py-4 border border-slate-200 rounded-2xl mb-6 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-center text-lg font-bold"
              onChange={(e) => updateState({ userName: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && setShowLoginModal(false)}
            />
            <button 
              onClick={() => setShowLoginModal(false)}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-[0.98]"
            >
              开始规划我的学期
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
