import './App.css';
import React from 'react'
import Lobby from './lobby';
import Room from './room';
import {Link, BrowserRouter as Router, Route, Routes} from "react-router-dom";
function App() {
  return (
  <Router>
    <Routes>
      <Route path ="/" element={<Lobby/>}/>
      <Route path="/Room" element={<Room/>}/>
      <Route path ="*" element={<Lobby/>}/>
    </Routes>
  </Router>
  
  );
}

export default App;
