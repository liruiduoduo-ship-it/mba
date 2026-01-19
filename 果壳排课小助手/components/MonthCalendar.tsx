
import React from 'react';
import { Course, CalendarDay } from '../types';
import { HOLIDAYS } from '../constants';

interface Props {
  year: number;
  month: number; // 0-indexed
  courses: Course[];
  selectedIds: string[];
}

const MonthCalendar: React.FC<Props> = ({ year, month, courses, selectedIds }) => {
  const monthNames = ["三月", "四月", "五月", "六月", "七月", "八月"];
  
  const generateDays = (): CalendarDay[] => {
    const days: CalendarDay[] = [];
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Padding for previous month
    for (let i = 0; i < firstDay; i++) {
      const d = new Date(year, month, -i);
      days.unshift({ date: d, dateStr: '', isHoliday: false, isCurrentMonth: false });
    }
    
    // Days of current month
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({
        date,
        dateStr,
        isHoliday: HOLIDAYS.includes(dateStr),
        isCurrentMonth: true
      });
    }
    
    return days;
  };

  const getTimeScore = (t: string) => {
    if (t === '08:30-17:00') return -1;
    const s = t.split('-')[0];
    if (!s.includes(':')) return 999;
    const [h, m] = s.split(':').map(Number);
    return h * 60 + m;
  };

  const shouldShowOnDate = (c: Course, dateStr: string) => {
    if (HOLIDAYS.includes(dateStr)) return false;
    if (c.dates && c.dates.includes(dateStr)) return true;
    if (c.start && c.end) {
      const cur = new Date(dateStr);
      return cur >= new Date(c.start) && cur <= new Date(c.end) && cur.getDay() === c.day;
    }
    return false;
  };

  const days = generateDays();
  const monthName = monthNames[month - 2] || "未知";

  return (
    <div className="mb-12">
      <h2 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-4">
        {year}年 {monthName}
        <span className="h-[2px] flex-1 bg-slate-100 rounded-full"></span>
      </h2>
      
      <div className="grid grid-cols-7 border-t border-l border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white">
        {["日", "一", "二", "三", "四", "五", "六"].map(d => (
          <div key={d} className="h-10 bg-slate-50 flex items-center justify-center text-xs font-bold text-slate-500 border-r border-b border-slate-200 uppercase">
            {d}
          </div>
        ))}
        
        {days.map((day, idx) => (
          <div 
            key={idx} 
            className={`min-h-[140px] p-2 border-r border-b border-slate-200 transition-colors ${
              !day.isCurrentMonth ? 'bg-slate-50/50' : 
              day.isHoliday ? 'bg-red-50/50' : 'bg-white'
            }`}
          >
            {day.isCurrentMonth && (
              <>
                <div className={`text-[11px] font-bold mb-1.5 ${day.isHoliday ? 'text-red-400' : 'text-slate-400'}`}>
                  {day.date.getDate()}
                </div>
                <div className="space-y-1">
                  {courses
                    .filter(c => shouldShowOnDate(c, day.dateStr))
                    .sort((a, b) => getTimeScore(a.time) - getTimeScore(b.time))
                    .map(c => {
                      const isActive = selectedIds.includes(c.id);
                      if (!isActive) return null;
                      
                      return (
                        <div 
                          key={c.id}
                          className="text-[9px] px-1.5 py-1 rounded border-l-[3px] font-bold leading-tight truncate transition-all hover:brightness-95"
                          style={{ 
                            backgroundColor: `${c.color}15`, 
                            borderLeftColor: c.color, 
                            color: c.color 
                          }}
                          title={c.name}
                        >
                          <span className="opacity-60 mr-1">
                            {c.time === '08:30-17:00' ? 'ALL' : c.time.split('-')[0]}
                          </span>
                          {c.name}
                        </div>
                      );
                    })}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MonthCalendar;
