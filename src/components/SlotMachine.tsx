import { useState, useEffect, useRef } from "react";

interface SlotMachineProps {
  genres: string[];
  isSpinning: boolean;
  onSpinComplete: (genre: string) => void;
}

export const SlotMachine = ({
  genres,
  isSpinning,
  onSpinComplete,
}: SlotMachineProps) => {
  const [, setCurrentGenre] = useState("");
  const [displayGenre, setDisplayGenre] = useState("🎰 Click to spin!");
  const intervalRef = useRef<number | null>(null);
  const spinStartTime = useRef<number>(0);

  useEffect(() => {
    if (isSpinning) {
      spinStartTime.current = Date.now();
      let speed = 30; // Initial speed in ms

      const spin = () => {
        const elapsed = Date.now() - spinStartTime.current;
        const duration = 3000; // 3 seconds total

        if (elapsed < duration) {
          // Gradually slow down
          speed = 30 + (elapsed / duration) * 200;

          const randomGenre = genres[Math.floor(Math.random() * genres.length)];
          setDisplayGenre(randomGenre);

          intervalRef.current = window.setTimeout(spin, speed);
        } else {
          // Final selection
          const finalGenre = genres[Math.floor(Math.random() * genres.length)];
          setCurrentGenre(finalGenre);
          setDisplayGenre(finalGenre);
          onSpinComplete(finalGenre);
        }
      };

      spin();
    }

    return () => {
      if (intervalRef.current) {
        clearTimeout(intervalRef.current);
      }
    };
  }, [isSpinning, genres, onSpinComplete]);

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Slot Machine Frame */}
      <div className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 p-1 rounded-3xl shadow-2xl">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8">
          {/* Display Window */}
          <div className="relative bg-black rounded-2xl p-8 mb-6 overflow-hidden border-4 border-yellow-400 shadow-inner">
            {/* Glow effect */}
            <div
              className={`absolute inset-0 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-orange-500/20 ${
                isSpinning ? "animate-pulse" : ""
              }`}
            ></div>

            {/* Genre Text */}
            <div className="relative z-10 text-center">
              <p
                className={`text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 min-h-[3rem] flex items-center justify-center transition-all duration-200 ${
                  isSpinning ? "blur-sm scale-110" : "blur-0 scale-100"
                }`}
              >
                {displayGenre}
              </p>
            </div>

            {/* Scan lines effect */}
            {isSpinning && (
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent animate-scan"></div>
              </div>
            )}
          </div>

          {/* Decorative elements */}
          <div className="flex justify-around mb-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  isSpinning ? "bg-yellow-400 animate-pulse" : "bg-slate-600"
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              ></div>
            ))}
          </div>
        </div>
      </div>

      {/* Sparkles effect when spinning */}
      {isSpinning && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-yellow-300 rounded-full animate-sparkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            ></div>
          ))}
        </div>
      )}
    </div>
  );
};
