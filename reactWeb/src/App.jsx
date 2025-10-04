import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import AppRoutes from "./routes/appRoutes.jsx"
import { ToastContainer, toast, Bounce } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

import './App.css'


function App() {


  return (
    <>

      {<AppRoutes />},
      {<ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick={false}
        pauseOnHover={true}
        draggable
        theme="light"
        transition={Bounce}
      />}
    </>
  );
}

export default App
