import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Placeholder routes - implement these pages later */}
        <Route path="/forgot-password" element={<div className="min-h-screen bg-black flex items-center justify-center text-white">Forgot Password - Coming Soon</div>} />
        <Route path="/check-build" element={<div className="min-h-screen bg-black flex items-center justify-center text-white">Check Build - Coming Soon</div>} />
        <Route path="/about" element={<div className="min-h-screen bg-black flex items-center justify-center text-white">About - Coming Soon</div>} />
        
        {/* 404 */}
        <Route path="*" element={<div className="min-h-screen bg-black flex items-center justify-center text-white">404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
