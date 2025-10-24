import { useState, useEffect } from 'react';
import { SlotMachine } from './components/SlotMachine';
import { getAvailableGenreSeeds, openGenreRadio } from './lib/spotify';

function App() {
  const [genres, setGenres] = useState<string[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadGenres();
  }, []);

  const loadGenres = async () => {
    try {
      const genreList = await getAvailableGenreSeeds();
      setGenres(genreList);
    } catch (error) {
      console.error('Error loading genres:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpin = () => {
    if (isSpinning || genres.length === 0) return;
    setIsSpinning(true);
    setSelectedGenre(null);
  };

  const handleSpinComplete = (genre: string) => {
    setIsSpinning(false);
    setSelectedGenre(genre);
  };

  const handlePlayGenre = () => {
    if (selectedGenre) {
      openGenreRadio(selectedGenre);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-pink-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-400 mb-4"></div>
          <p className="text-white text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-slate-900 to-pink-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 mb-4">
            Genre Roulette
          </h1>
          <p className="text-slate-300 text-lg">
            {genres.length} genres loaded • Spin to discover!
          </p>
        </div>

        {/* Slot Machine */}
        <SlotMachine
          genres={genres}
          isSpinning={isSpinning}
          onSpinComplete={handleSpinComplete}
        />

        {/* Controls */}
        <div className="mt-12 flex flex-col gap-4">
          <button
            onClick={handleSpin}
            disabled={isSpinning}
            className={`w-full py-6 rounded-2xl font-bold text-2xl transition-all duration-300 shadow-lg ${
              isSpinning
                ? 'bg-slate-600 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-white hover:shadow-2xl hover:scale-105 active:scale-95'
            }`}
          >
            {isSpinning ? '🎰 Spinning...' : '🎲 Spin the Wheel!'}
          </button>

          {selectedGenre && !isSpinning && (
            <button
              onClick={handlePlayGenre}
              className="w-full py-6 rounded-2xl font-bold text-2xl bg-gradient-to-r from-green-500 to-green-600 text-white hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg animate-fadeIn"
            >
              🎵 Play {selectedGenre} on Spotify
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
