import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import NotFoundPage from './pages/Quizzes/NotFoundPage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';

const App = () => {
  const isAuthenticated = false; // Placeholder for authentication state
  const loading = false; // Placeholder for loading state
  if(isAuthenticated) {
    console.log("User is authenticated");
  } else {
    console.log("User is not authenticated");
  }
  if(loading) {
    return(
      <div className='flex justify-center items-center h-screen'>
        <p>Loading...</p>
      </div>
    )
  }
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Define your routes here */}
        <Route 
        path="/" 
        element= {isAuthenticated ? <Navigate to ="/dashboard" replace/> :  <Navigate to ="/login" replace/>} />
        <Route path="/login" element={<LoginPage />}/>
        <Route path="/register" element={<RegisterPage />}/>

        <Route path="/dashboard" element={<DashboardPage />}/>


        <Route path = "*" element={<NotFoundPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
