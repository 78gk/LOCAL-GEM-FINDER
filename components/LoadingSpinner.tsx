
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400"></div>
      <p className="ml-4 text-lg text-slate-300">Finding gems...</p>
    </div>
  );
};
