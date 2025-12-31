import { useEffect, useState } from 'react';
import ChessTroll from './ChessTroll';
import WeightLossJourney from './WeightLossJourney';
import SkillsLearned from './SkillsLearned';
import AskSakshi from './AskSakshi';

const MainPage = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className={`min-h-screen bg-gray-900 py-12 px-4 transition-opacity duration-1000 ${
      loaded ? 'opacity-100' : 'opacity-0'
    }`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 glow-text">
            The Journey of Sakshi 2025
          </h1>
          <p className="text-xl text-gray-400">
            Witness the transformation. Experience the chaos.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-16">
          {/* Section A: Chess Troll */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <ChessTroll />
          </div>

          {/* Section B: Weight Loss Journey */}
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <WeightLossJourney />
          </div>

          {/* Section C: Skills Learned */}
          <div className="animate-slide-up" style={{ animationDelay: '0.6s' }}>
            <SkillsLearned />
          </div>

          {/* Section D: Ask Sakshi */}
          <div className="animate-slide-up" style={{ animationDelay: '0.8s' }}>
            <AskSakshi />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-20 text-gray-500 text-sm">
          <p>Made with 💜 and trolling intent</p>
          <p className="mt-2">© 2025 Sakshi.exe - All rights reserved (especially the rights to troll)</p>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
