import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './page/header/Header';
import Dashboard from './page/dashboard/Dashboard';
import NoMatch from './page/noMatch/NoMatch';
import PostUser from './page/employe/PostUser'


function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/employe" element={<PostUser />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </>
  );
}

export default App;
