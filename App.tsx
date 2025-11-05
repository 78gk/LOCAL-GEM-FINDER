
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { LocationInput } from './components/LocationInput';
import { CategorySelector } from './components/CategorySelector';
import { RecommendationCard } from './components/RecommendationCard';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { SourceList } from './components/SourceList';
import { findHiddenGems } from './services/geminiService';
import { CATEGORIES } from './constants';
import type { Recommendation, GroundingSource } from './types';

const App: React.FC = () => {
  const [location, setLocation] = useState<string>('');
  const [category, setCategory] = useState<string>(CATEGORIES[0].id);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const handleFindGems = useCallback(async () => {
    if (!location) {
      setError('Please enter a location.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setRecommendations([]);
    setSources([]);

    try {
      const selectedCategory = CATEGORIES.find(c => c.id === category)?.name || 'places';
      const result = await findHiddenGems(location, selectedCategory);
      setRecommendations(result.recommendations);
      setSources(result.sources);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [location, category]);

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-100 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col">
        <div className="w-full max-w-2xl mx-auto text-center">
          <p className="text-lg md:text-xl text-slate-400 mb-8">
            Discover locally-loved spots and hidden treasures in any city, powered by real-time sentiment analysis.
          </p>
        </div>

        <div className="w-full max-w-2xl mx-auto bg-slate-800/50 p-6 rounded-2xl shadow-lg ring-1 ring-white/10 backdrop-blur-sm">
          <LocationInput onLocationChange={setLocation} />
          <CategorySelector selectedCategory={category} onSelectCategory={setCategory} />
          <button
            onClick={handleFindGems}
            disabled={isLoading || !location}
            className="w-full mt-4 bg-teal-500 hover:bg-teal-400 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-opacity-75"
          >
            {isLoading ? 'Searching for gems...' : 'Find Hidden Gems'}
          </button>
        </div>
        
        <div className="mt-12 w-full max-w-4xl mx-auto">
          {isLoading && <LoadingSpinner />}
          {error && <ErrorDisplay message={error} />}
          {!isLoading && !error && hasSearched && recommendations.length === 0 && (
            <div className="text-center py-10">
              <h3 className="text-xl font-semibold text-slate-300">No Gems Found</h3>
              <p className="text-slate-400 mt-2">Try a different location or category. Some places are too hidden, even for us!</p>
            </div>
          )}
          {recommendations.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((rec, index) => (
                <RecommendationCard key={index} recommendation={rec} />
              ))}
            </div>
          )}
          {sources.length > 0 && <SourceList sources={sources} />}
        </div>
      </main>
       <footer className="text-center py-4 text-slate-500 text-sm">
            <p>Built by a world-class senior frontend React engineer.</p>
        </footer>
    </div>
  );
};

export default App;
