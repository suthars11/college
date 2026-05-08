import React from 'react';

export const TaskSkeleton = () => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border animate-pulse">
    <div className="h-6 bg-gray-200 dark:bg-slate-700 rounded-lg w-3/4 mb-4"></div>
    <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded-lg w-full mb-2"></div>
    <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded-lg w-2/3 mb-4"></div>
    <div className="flex justify-between items-center">
      <div className="h-8 w-8 bg-gray-200 dark:bg-slate-700 rounded-full"></div>
      <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded-lg w-20"></div>
    </div>
  </div>
);

export const NoticeSkeleton = () => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-sm border animate-pulse">
    <div className="h-5 bg-gray-200 dark:bg-slate-700 rounded-lg w-2/3 mb-3"></div>
    <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded-lg w-full mb-2"></div>
    <div className="h-4 bg-gray-200 dark:bg-slate-700 rounded-lg w-3/4 mb-4"></div>
    <div className="flex gap-2">
      <div className="h-6 w-16 bg-gray-200 dark:bg-slate-700 rounded-full"></div>
      <div className="h-6 w-16 bg-gray-200 dark:bg-slate-700 rounded-full"></div>
    </div>
  </div>
);