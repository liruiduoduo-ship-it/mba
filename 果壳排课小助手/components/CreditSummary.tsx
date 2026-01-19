
import React from 'react';
import { Course, CourseType } from '../types';

interface Props {
  selectedCourses: Course[];
}

const CreditSummary: React.FC<Props> = ({ selectedCourses }) => {
  const degreeCredits = selectedCourses
    .filter(c => c.type === CourseType.COMPULSORY || c.type === CourseType.CORE)
    .reduce((sum, c) => sum + (parseFloat(c.credit.split('/')[0]) || 0), 0);

  const electiveCredits = selectedCourses
    .filter(c => c.type === CourseType.PROFESSIONAL || c.type === CourseType.ELECTIVE)
    .reduce((sum, c) => sum + (parseFloat(c.credit.split('/')[0]) || 0), 0);

  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="bg-red-50 border border-red-100 p-4 rounded-2xl text-center shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-red-400 opacity-20"></div>
        <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider mb-1">学位课学分</p>
        <p className="text-3xl font-black text-red-600 leading-tight">{degreeCredits}</p>
        <div className="mt-1 flex flex-col gap-0.5">
          <p className="text-[9px] text-red-400 font-bold leading-none">计算逻辑:</p>
          <p className="text-[8px] text-red-400 opacity-80 leading-none">必修 + 核心课程</p>
        </div>
      </div>
      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl text-center shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-indigo-400 opacity-20"></div>
        <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider mb-1">选修/专业课</p>
        <p className="text-3xl font-black text-indigo-600 leading-tight">{electiveCredits}</p>
        <div className="mt-1 flex flex-col gap-0.5">
          <p className="text-[9px] text-indigo-400 font-bold leading-none">计算逻辑:</p>
          <p className="text-[8px] text-indigo-400 opacity-80 leading-none">专业 + 选修课程</p>
        </div>
      </div>
    </div>
  );
};

export default CreditSummary;
