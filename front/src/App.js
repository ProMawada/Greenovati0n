// src/App.js
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Header from './Header';
import Home from './Home';
import Login from './Login';
import Profile from './Profile';
import Requests from './Requests';
import Collectors from './Collectors';
import Offers from './Offers';
import Contact_section from './Contact_section';   // صفحة الشات الجديدة

import './App.css';
import axios from 'axios';

function App() {
  // مبدئيا خليه null بدل [] عشان الشرط يشتغل صح
  const [user, setUser] = useState(null);          
  const [showLogin, setShowLogin] = useState(false); 

  const handleOpenLogin = () => setShowLogin(true);    
  const handleCloseLogin = () => setShowLogin(false);  

  return (
    <BrowserRouter>
      <Header
        user={user}
        setUser={setUser}
        onRegistrationClick={handleOpenLogin}
      />

      {/* نافذة تسجيل الدخول (تظهر فقط عند showLogin = true) */}
      <Login
        show={showLogin}
        onClose={handleCloseLogin}
        setUser={setUser}
      />

      {/* بقية الموقع */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/profile"
            element={user ? <Profile /> : <Navigate to="/" />}
          />

          <Route
            path="/requests"
            element={user ? <Requests /> : <Navigate to="/" />}
          />

          <Route
            path="/collectors"
            element={user ? <Collectors /> : <Navigate to="/" />}
          />

          <Route
            path="/offers"
            element={user ? <Offers /> : <Navigate to="/" />}
          />

          <Route path="/login" element={<Login />} />

          {/* صفحة الدعم اللي فيها Chatbase */}
          <Route path="/support" element={<Contact_section />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
