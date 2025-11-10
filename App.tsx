
import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { LocalizationProvider } from './hooks/useLocalization';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ResearchPage from './pages/ResearchPage';
import FertilizersPage from './pages/FertilizersPage';
import CalculatorPage from './pages/CalculatorPage';
import AskRolexPage from './pages/AskRolexPage';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import SourcesPage from './pages/SourcesPage';

const App: React.FC = () => {
  const [isRolexOpen, setIsRolexOpen] = useState(false);

  return (
    <LocalizationProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen bg-[#FDFBF5] text-[#1a472a]">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/research" element={<ResearchPage />} />
              <Route path="/fertilizers" element={<FertilizersPage />} />
              <Route path="/calculator" element={<CalculatorPage />} />
              <Route path="/ask-rolex" element={<AskRolexPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/sources" element={<SourcesPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </LocalizationProvider>
  );
};

export default App;