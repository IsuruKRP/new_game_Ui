
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PoseMirror from './components/PoseMirror.jsx';
import SimonSays from './components/SimonSays.jsx';
import BalanceBeam from './components/BalanceBeam.jsx';
import './index.css';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-blue-600 p-4">
          <ul className="flex space-x-4 justify-center text-white">
            <li><Link to="/" className="text-lg">Pose Mirror</Link></li>
            <li><Link to="/simon-says" className="text-lg">Simon Says</Link></li>
            <li><Link to="/balance-beam" className="text-lg">Balance Beam</Link></li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<PoseMirror />} />
          <Route path="/simon-says" element={<SimonSays />} />
          <Route path="/balance-beam" element={<BalanceBeam />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;