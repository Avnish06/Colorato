import React from 'react';
import AllRoute from '../router'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PromoModal from '../../components/PromoModal/PromoModal';





const App = () => {
  return (
    <div className="App" id='scrool'>
      <AllRoute />
      <PromoModal />
      <ToastContainer />
    </div>
  );
}

export default App;
