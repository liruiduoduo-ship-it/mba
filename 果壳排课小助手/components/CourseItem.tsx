
import React from 'react';
import { Course, CourseType } from '../types';

interface Props {
  course: Course;
  isSelected: boolean;
  isViewerMode: boolean;
  onToggle: (id: string) => void;
}

const CourseItem: React.FC<Props> = ({ course, isSelected, isViewerMode, onToggle }) => {
  const getTypeStyles = (type: CourseType) => {
    switch (type) {
      case CourseType.COMPULSORY:
        return 'text-red-600 bg-red-50 ring-1 ring-red-100';
      case CourseType.CORE:
        return 'text-amber-600 bg-amber-50 ring-1 ring-amber-100';
      case CourseType.PROFESSIONAL:
        return 'text-blue-600 bg-blue-50 ring-1 ring-blue-100';
      case CourseType.ELECTIVE:
        return 'text-purple-600 bg-purple-50 ring-1 ring-purple-100';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div 
      className={`p-3 rounded-xl border transition-all duration-200 group ${
        isSelected 
          ? 'bg-indigo-50/50 border-indigo-200 ring-1 ring-indigo-500/10' 
          : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
      }`}
    >
      <label className={`flex items-start gap-3 ${isViewerMode ? 'cursor-default' : 'cursor-pointer'}`}>
        <input 
          type="checkbox" 
          checked={isSelected}
          disabled={isViewerMode}
          onChange={() => onToggle(course.id)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 disabled:opacity-50"
        />
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-center mb-1">
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded leading-none ${getTypeStyles(course.type)}`}>
              {course.type}
            </span>
            <span className="text-[10px] text-slate-400 font-mono italic">
              {course.credit}
            </span>
          </div>
          <h3 className="text-sm font-bold text-slate-800 leading-tight truncate" title={course.name}>
            {course.name}
          </h3>
          <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-tight">
            {course.time} • {course.id}
          </p>
        </div>
      </label>
    </div>
  );
};

export default CourseItem;
