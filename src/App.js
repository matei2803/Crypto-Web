import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import OurModel from './components/OurModel';
import Exchanges from './components/Exchanges';
import Coins from './components/Coins';
import CoinDetails from './components/CoinDetails';
import Footer from './components/Footer';
import './App.css';
import { Login } from './components/Login';
import { Register } from './components/Register';
import EditProgile from './components/EditProfile';
import User from './components/User';
import { AuthProvider } from './AuthContext';
import Contact from './components/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); 
  }, [pathname]); 

  return null; 
}

function App() {
  return (
    <>
      <AuthProvider>
      <ScrollToTop />
      <Routes>
        <Route path='/' element={<OurModel />} />
        <Route path='/exchanges' element={<Exchanges />} />
        <Route path='/coins' element={<Coins />} />
        <Route path='/coins/:id' element={<CoinDetails />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/profile' element={<EditProgile />} />
        <Route path='/user' element={<User />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      <Footer/>
      </AuthProvider>
    </>
  );
}

export default App;
