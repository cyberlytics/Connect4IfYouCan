import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Lobby from './lobby';
import Room from './room';
import WaitingRoom from './WaitingRoom';
import WinningScreen from './WinningScreen';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Lobby />} />
        <Route path="/WaitingRoom" element={<WaitingRoom />} />
        <Route path="/Room" element={<Room />} />
        <Route path="/WinningScreen" element={<WinningScreen />} />
        <Route path="*" element={<Lobby />} />
      </Routes>
    </Router>
  );
}

export default App;
