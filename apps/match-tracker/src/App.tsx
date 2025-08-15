import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CricketThemeProvider } from './theme/ThemeProvider';
import { GlobalStyles } from './styles/GlobalStyles';
import { Header } from './components/layout/Header';
import { Home } from './pages/Home';
import { MatchSetup } from './pages/MatchSetup';
import { LiveMatch } from './pages/LiveMatch';
import { BallByBallScoring } from './pages/BallByBallScoring';
import { MatchSummary } from './pages/MatchSummary';

function App() {
  return (
    <CricketThemeProvider>
      <GlobalStyles />
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/setup" element={<MatchSetup />} />
              <Route path="/live/:matchId" element={<LiveMatch />} />
              <Route path="/scoring/:matchId" element={<BallByBallScoring />} />
              <Route path="/summary/:matchId" element={<MatchSummary />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CricketThemeProvider>
  );
}

export default App;
