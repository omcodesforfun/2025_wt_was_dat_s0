import { useEffect, useState } from 'react';

const LandingPage = ({ onExplore }) => {
  const [floatingEmojis] = useState(['🚀', '♟️', '💪', '✨', '🎯', '⚡', '🔥', '🎮']);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Floating emojis */}
      {floatingEmojis.map((emoji, index) => (
        <div
          key={index}
          className="absolute text-4xl animate-float opacity-20"
          style={{
            left: `${(index + 1) * 12}%`,
            top: `${20 + (index * 10)}%`,
            animationDelay: `${index * 0.3}s`,
          }}
        >
          {emoji}
        </div>
      ))}

      {/* Main content */}
      <div className={`z-10 text-center px-4 transition-all duration-1000 ${
        loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <h1 className="text-6xl md:text-8xl font-bold mb-6 glow-text animate-slide-up">
          Sakshi.exe
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold mb-4 text-purple-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          2025 Upgrade Complete ✓
        </h2>

        <div className="text-xl md:text-2xl mb-8 space-y-2 text-gray-300 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <p className="font-mono">Patch Notes 2025:</p>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            <span className="bg-purple-600/30 px-4 py-2 rounded-lg border border-purple-500">
              Confidence ↑ 200%
            </span>
            <span className="bg-purple-600/30 px-4 py-2 rounded-lg border border-purple-500">
              Chess Skills ↑ 150%
            </span>
            <span className="bg-purple-600/30 px-4 py-2 rounded-lg border border-purple-500">
              English ↑ 300%
            </span>
            <span className="bg-purple-600/30 px-4 py-2 rounded-lg border border-purple-500">
              Aura ↑ ∞
            </span>
          </div>
        </div>

        <p className="text-lg text-gray-400 mb-12 italic animate-fade-in" style={{ animationDelay: '0.6s' }}>
          "Because being average is so 2024"
        </p>

        <button
          onClick={onExplore}
          className="px-12 py-4 text-2xl font-bold bg-purple-600 hover:bg-purple-700 rounded-full
                   transition-all duration-300 transform hover:scale-110 glow-button
                   animate-fade-in"
          style={{ animationDelay: '0.8s' }}
        >
          Explore The Journey →
        </button>

        <p className="mt-8 text-sm text-gray-500 animate-fade-in" style={{ animationDelay: '1s' }}>
          ⚠️ Warning: May contain excessive confidence and trolling
        </p>
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full" style={{
          backgroundImage: 'linear-gradient(rgba(147, 51, 234, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(147, 51, 234, 0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>
    </div>
  );
};

export default LandingPage;
