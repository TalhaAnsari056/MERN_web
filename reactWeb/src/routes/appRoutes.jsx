import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import SignUp from "../pages/auth/SignUp";
import Login from '../pages/auth/Login.jsx';
import Dashboard from '../pages/dashboard.jsx';
import NotFound from '../pages/NotFound.jsx';
import { AnimatePresence, motion } from 'framer-motion';
import PageWrapper from './pageWrapper.jsx';

const AppRoutes = () => {

  const location = useLocation();

  return (
    <>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path='/signup' element={
            <PageWrapper>
            <SignUp />
            </PageWrapper>
            }
             />
          <Route path='/dashboard' element={ 
            <PageWrapper>
            <Dashboard />
            </PageWrapper>
          } />
          {/* <Route path='/login' element={<Login/>}/> */}
          <Route path='/login' element={ 
            <PageWrapper>
            <Login />
            </PageWrapper>
          } />
          <Route path='*' element={ 
            <PageWrapper>
            <NotFound />
            </PageWrapper>} 
            />
        </Routes>
      </AnimatePresence>
    </>
  )
}
export default AppRoutes;