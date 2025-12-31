import { useState } from 'react';

const SkillsLearned = () => {
  const [showAnswer, setShowAnswer] = useState(false);
  const [shake, setShake] = useState(false);

  const handleGuess = () => {
    setShake(true);
    setTimeout(() => {
      setShowAnswer(true);
      setShake(false);
    }, 800);
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300">
      <h2 className="text-4xl font-bold mb-4 text-purple-300">
        🧠 The Skills Challenge
      </h2>
      <p className="text-gray-300 mb-6 text-lg">
        Can you guess how many NEW skills Sakshi learned this year?
      </p>

      {!showAnswer ? (
        // Guessing Section
        <div className="text-center py-12">
          <div className="mb-8 animate-float">
            <div className="text-8xl mb-6">🤔</div>
            <p className="text-3xl font-bold text-purple-300 mb-4">
              Take a wild guess...
            </p>
            <div className="flex justify-center gap-4 mb-8 flex-wrap">
              <div className="bg-gray-700 px-6 py-3 rounded-lg border border-gray-600">
                <p className="text-xl text-gray-300">5 skills?</p>
              </div>
              <div className="bg-gray-700 px-6 py-3 rounded-lg border border-gray-600">
                <p className="text-xl text-gray-300">10 skills?</p>
              </div>
              <div className="bg-gray-700 px-6 py-3 rounded-lg border border-gray-600">
                <p className="text-xl text-gray-300">50+ skills?</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleGuess}
            className={`px-12 py-4 text-2xl font-bold bg-purple-600 hover:bg-purple-700 rounded-full
                     transition-all duration-300 transform hover:scale-110 glow-button
                     ${shake ? 'animate-glitch' : ''}`}
          >
            Reveal The Truth! 👀
          </button>
        </div>
      ) : (
        // Answer Revealed Section
        <div className="text-center py-12 animate-fade-in">
          <div className="mb-6">
            <p className="text-5xl font-bold text-yellow-400 mb-4 animate-pulse glow-text">
              THE ANSWER IS...
            </p>
          </div>

          {/* Zero Image with Epic Animation */}
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur-xl opacity-75 animate-pulse"></div>
            <div className="relative bg-gray-900 rounded-2xl p-8 border-4 border-purple-500 shadow-2xl transform hover:scale-105 transition-transform duration-500">
              <img
                src="/images/zero.png"
                alt="Zero Skills"
                className="max-w-md w-full h-auto mx-auto animate-slide-up"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="%231f2937"/><text x="50%" y="50%" text-anchor="middle" fill="%239333ea" font-size="120" font-weight="bold">0</text><text x="50%" y="80%" text-anchor="middle" fill="%236b7280" font-size="16">zero.png not found</text></svg>';
                }}
              />
            </div>
          </div>

          {/* Troll Message */}
          <div className="bg-gradient-to-r from-purple-900 to-pink-900 rounded-xl p-6 max-w-2xl mx-auto border-2 border-purple-500 shadow-2xl">
            <p className="text-3xl font-bold text-white mb-3">
              Plot Twist! 🎭
            </p>
            <p className="text-xl text-gray-200 mb-2">
              Sakshi was already perfect. No new skills needed! 😏
            </p>
            <p className="text-lg text-purple-300 italic">
              Why learn new skills when you can master flexing the ones you already have? 💅
            </p>
            <p className="text-lg text-purple-300 italic">
              ⚠️ This is miss information just to save the life of innocent developer ! 
            </p>
          </div>

          {/* Troll Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="bg-purple-900/50 rounded-lg p-4 border border-purple-500">
              <p className="text-4xl font-bold text-purple-300">♾️</p>
              <p className="text-sm text-gray-400 mt-2">Existing Skills</p>
            </div>
            <div className="bg-purple-900/50 rounded-lg p-4 border border-purple-500">
              <p className="text-4xl font-bold text-pink-400">0</p>
              <p className="text-sm text-gray-400 mt-2">New Skills Needed</p>
            </div>
            <div className="bg-purple-900/50 rounded-lg p-4 border border-purple-500">
              <p className="text-4xl font-bold text-yellow-400">100%</p>
              <p className="text-sm text-gray-400 mt-2">Confidence</p>
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={() => setShowAnswer(false)}
            className="mt-8 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-gray-300 font-medium transition-all duration-300"
          >
            Ask Again 🔄
          </button>
        </div>
      )}

      {/* Small hint at bottom */}
      {!showAnswer && (
        <p className="text-center text-sm text-gray-500 mt-6 italic">
          Hint: The answer might surprise you 😏
        </p>
      )}
    </div>
  );
};

export default SkillsLearned;
