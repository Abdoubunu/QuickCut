// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/navbar';
import Main from './components/main';
import Second from './components/second';
import Third from './components/third';
import Fourth from './components/fourth';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Main />
            <Second />
            <Third />
            <Fourth />
          </>
        } />
        {/* Add other routes as needed for About us, etc. */}
      </Routes>
    </Router>
  );
}

export default App;