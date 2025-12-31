import { useState } from 'react';

const WeightLossJourney = () => {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300">
      <h2 className="text-4xl font-bold mb-4 text-purple-300">
        🏋️ Weight Loss Journey 2025
      </h2>
      <p className="text-gray-300 mb-6 text-lg">
        Witness the transformation. From dedication to results.
      </p>

      {/* Before & After Container */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* BEFORE - Left Side */}
        <div className="relative group">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-purple-600 px-6 py-2 rounded-full text-white font-bold text-lg z-10 shadow-lg">
            BEFORE
          </div>
          <div className="bg-gray-900 rounded-xl overflow-hidden border-4 border-purple-500/50 shadow-2xl animate-slide-up">
            <img
              src="/images/before.png"
              alt="Before"
              className="w-full h-auto object-cover"
              onError={(e) => {
                e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="%23374151"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="20">before.png not found</text></svg>';
              }}
            />
          </div>
          <div className="mt-4 text-center">
            <p className="text-gray-400 text-sm italic">The starting point</p>
          </div>
        </div>

        {/* AFTER - Right Side */}
        <div className="relative group">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-600 px-6 py-2 rounded-full text-white font-bold text-lg z-10 shadow-lg">
            AFTER
          </div>
          <div className="bg-gray-900 rounded-xl overflow-hidden border-4 border-green-500/50 shadow-2xl relative">
            {!revealed ? (
              // Tap to Reveal Overlay
              <div
                onClick={handleReveal}
                className="cursor-pointer bg-gradient-to-br from-purple-900 to-gray-900 flex items-center justify-center hover:scale-105 transition-transform duration-300"
                style={{ minHeight: '500px' }}
              >
                <div className="text-center p-8 animate-pulse">
                  <div className="text-8xl mb-6">🎭</div>
                  <p className="text-4xl font-bold text-purple-300 mb-4 glow-text">
                    Tap to Reveal
                  </p>
                  <p className="text-xl text-gray-400">
                    The transformation awaits...
                  </p>
                  <div className="mt-6 inline-block px-8 py-4 bg-purple-600 rounded-full font-bold text-lg glow-button">
                    Click Here! ✨
                  </div>
                </div>
              </div>
            ) : (
              // After Image with Animation
              <div className="animate-fade-in">
                <img
                  src="/images/after.png"
                  alt="After"
                  className="w-full h-auto object-cover transform scale-100 hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="%2310b981"/><text x="50%" y="50%" text-anchor="middle" fill="white" font-size="20">after.png not found</text></svg>';
                  }}
                />
                {/* Celebration Overlay */}
                <div className="absolute top-4 right-4 bg-green-600 px-4 py-2 rounded-lg font-bold text-white animate-bounce">
                  🔥 TRANSFORMED!
                </div>
              </div>
            )}
          </div>
          <div className="mt-4 text-center">
            {revealed ? (
              <p className="text-green-400 font-bold text-lg animate-fade-in">
                Dedication paid off! 💪
              </p>
            ) : (
              <p className="text-gray-400 text-sm italic">Click to see the results</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Stats */}
      {revealed && (
        <div className="mt-8 grid grid-cols-3 gap-4 animate-slide-up">
          <div className="bg-purple-900/50 rounded-lg p-4 text-center border border-purple-500">
            <p className="text-3xl font-bold text-purple-300">💪</p>
            <p className="text-sm text-gray-400 mt-2">Discipline</p>
          </div>
          <div className="bg-purple-900/50 rounded-lg p-4 text-center border border-purple-500">
            <p className="text-3xl font-bold text-green-400">🎯</p>
            <p className="text-sm text-gray-400 mt-2">Consistency</p>
          </div>
          <div className="bg-purple-900/50 rounded-lg p-4 text-center border border-purple-500">
            <p className="text-3xl font-bold text-yellow-400">✨</p>
            <p className="text-sm text-gray-400 mt-2">Results</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeightLossJourney;
