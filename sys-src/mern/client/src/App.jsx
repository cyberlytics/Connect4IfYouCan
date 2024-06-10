//import logo from './logo.svg';
import './App.css';
import React from 'react'
import Room from './room';
import Startpage from '/startpage';
import Lobby from './lobby';
import {Link, BrowserRouter as Router, Route, Routes} from "react-router-dom";
function App() {
  return (
  <Router>
    <Routes>
      <Route path ="/" element={<Startpage/>}/>
      <Route path ="/Room" element={<Room/>}/>
      <Route path="/Lobby" element={<Lobby/>}/>
      <Route path ="*" element={<Startpage/>}/>
    </Routes>
  </Router>
  
  );
}

export default App;
