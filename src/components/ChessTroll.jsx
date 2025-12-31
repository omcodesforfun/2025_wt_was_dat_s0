import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const ChessTroll = () => {
  const [showModal, setShowModal] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [showWin, setShowWin] = useState(false);

  const trollMessages = [
    "You sure about that? 🤔",
    "Think again... 🧐",
    "Last warning... ⚠️",
    "Your move, champ 😏"
  ];

  useEffect(() => {
    if (showModal && messageIndex < trollMessages.length - 1) {
      const timer = setTimeout(() => {
        setMessageIndex(prev => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [showModal, messageIndex]);

  const handleOpenModal = () => {
    setShowModal(true);
    setMessageIndex(0);
    setShowWin(false);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setMessageIndex(0);
    setShowWin(false);
  };

  const handleChessboardClick = () => {
    setShowWin(true);
    // Fire confetti
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      confetti({
        particleCount: 3,
        angle: randomInRange(55, 125),
        spread: randomInRange(50, 70),
        origin: { x: randomInRange(0.1, 0.9), y: Math.random() - 0.2 }
      });
    }, 50);
  };

  return (
    <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl border border-purple-500/30 hover:border-purple-500/60 transition-all duration-300">
      <h2 className="text-4xl font-bold mb-4 text-purple-300">
        Sakshi has improved alot in chess ♟️ 
      </h2>
      <p className="text-gray-300 mb-6 text-lg">
        Can you beat Sakshi at chess? Tap to find out...
      </p>
      <button
        onClick={handleOpenModal}
        className="px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-lg font-bold text-xl
                 transition-all duration-300 transform hover:scale-105 glow-button"
      >
        Try to Win Against Sakshi
      </button>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 animate-fade-in"
          onClick={handleCloseModal}
        >
          <div
            className="bg-gray-800 rounded-2xl p-8 max-w-2xl w-full mx-4 border-2 border-purple-500
                       transform transition-all duration-300 scale-100 hover:scale-[1.02]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={handleCloseModal}
              className="float-right text-gray-400 hover:text-white text-2xl"
            >
              ✕
            </button>

            {/* Sakshi Image */}
            <div className="mb-6 text-center">
              <img
                src="/images/sakshi.png"
                alt="Sakshi"
                className="w-48 h-48 mx-auto rounded-full object-cover border-4 border-purple-500 shadow-2xl animate-fade-in"
                onError={(e) => {
                  // Fallback to crown emoji if image not found
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              {/* Fallback */}
              <div className="w-48 h-48 mx-auto bg-gradient-to-br from-purple-600 to-pink-600 rounded-full items-center justify-center text-8xl mb-4" style={{ display: 'none' }}>
                👑
              </div>
            </div>

            {/* Animated troll messages */}
            {!showWin && (
              <div className="text-center mb-6">
                <p className="text-3xl font-bold text-purple-300 animate-pulse min-h-[80px] flex items-center justify-center">
                  {trollMessages[messageIndex]}
                </p>
              </div>
            )}

            {/* Chessboard */}
            <div className="relative">
              <div
                onClick={handleChessboardClick}
                className="cursor-pointer hover:scale-105 transition-transform duration-300"
              >
                {/* Chessboard image */}
                <img
                  src="/images/chess.png"
                  alt="Chessboard"
                  className="w-full rounded-lg border-4 border-amber-900 shadow-2xl"
                  onError={(e) => {
                    // Fallback to generated chessboard if image not found
                    e.target.style.display = 'none';
                    e.target.nextElementSibling.style.display = 'block';
                  }}
                />
                {/* Fallback generated chessboard */}
                <div className="aspect-square bg-gradient-to-br from-amber-800 to-amber-600 rounded-lg p-4 border-4 border-amber-900" style={{ display: 'none' }}>
                  <div className="grid grid-cols-8 grid-rows-8 h-full gap-0">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <div
                        key={i}
                        className={`${
                          (Math.floor(i / 8) + i) % 2 === 0
                            ? 'bg-amber-100'
                            : 'bg-amber-800'
                        } flex items-center justify-center text-2xl`}
                      >
                        {i === 28 && '♔'}
                        {i === 35 && '♚'}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-center text-sm text-gray-400 mt-2 italic">
                  Tap anypiece to begin.
                </p>
              </div>

              {/* Win message */}
              {showWin && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/70 rounded-lg animate-fade-in">
                  <div className="text-center p-8 bg-gray-900 rounded-xl border-2 border-green-500">
                    <p className="text-5xl mb-4">🎉</p>
                    <p className="text-3xl font-bold text-green-400 mb-2">
                      Congratulations!
                    </p>
                    <p className="text-xl text-gray-300 mb-2">
                      You won... because it's Sakshi.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChessTroll;
