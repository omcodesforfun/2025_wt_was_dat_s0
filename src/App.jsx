import { useState } from 'react';
import LandingPage from './components/LandingPage';
import MainPage from './components/MainPage';

function App() {
  const [showMainPage, setShowMainPage] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 overflow-hidden">
      {!showMainPage ? (
        <LandingPage onExplore={() => setShowMainPage(true)} />
      ) : (
        <MainPage />
      )}
    </div>
  );
}

export default App;
