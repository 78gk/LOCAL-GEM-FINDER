
import React from 'react';
import { CATEGORIES } from '../constants';

interface CategorySelectorProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="mt-4">
      <p className="block text-sm font-medium text-slate-300 mb-2">Select a Category</p>
      <div className="grid grid-cols-3 gap-3">
        {CATEGORIES.map(({ id, name, icon }) => (
          <button
            key={id}
            onClick={() => onSelectCategory(id)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all duration-200 ease-in-out
              ${selectedCategory === id
                ? 'bg-teal-500/20 border-teal-500 text-teal-300'
                : 'bg-slate-700/50 border-slate-600 hover:border-slate-500 text-slate-400 hover:text-slate-200'
              }`}
          >
            {icon}
            <span className="mt-2 text-sm font-semibold">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
