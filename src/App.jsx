import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { WalletProvider, useWallet } from './context/WalletContext';
import { GameProvider } from './context/GameContext';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import GamePage from './pages/GamePage';

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { isConnected } = useWallet();
  
  if (!isConnected) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/play" 
        element={
          <ProtectedRoute>
            <GamePage />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <WalletProvider>
        <GameProvider>
          <div className="min-h-screen">
            <AppRoutes />
          </div>
        </GameProvider>
      </WalletProvider>
    </Router>
  );
}

export default App;
