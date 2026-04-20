import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import { Route, Router, Routes } from 'react-router-dom'
import Overview from './pages/Overview'
import TiltCard from './components/TitleCard'
import Generator from './pages/Generator'
import AuthForm  from './pages/AuthForm'
import GoogleOneTapLogin from './components/GoogleOneTap'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from './contexts/AuthContexts'
import ProfilePage from './pages/ProfilePage'
import ProtectedRoute from './components/ProtectedRoute'
import UploadFile from './pages/UploadFile'

function App() {
  const [count, setCount] = useState(0)
  const { isAuthenticated, user, loading } = useAuth();
  const [userProp, setUserProp] = useState({
    userName: "",
    email: "",
    sub: "",
    picture: "",
  });
  // const [showGoogleOneTap, setShowGoogleOneTap] = useState(true);

  // useEffect(() => {
  //   setShowGoogleOneTap(true)
  // }, [])

  useEffect(() => {
    if (isAuthenticated()) {
      setUserProp({
        userName: user.name !== null ? user.name : "", // Add fallback to user.name
        email: user.email,
        sub: user._id || "", // Add user ID
        picture: user.pictureUrl || "", // Add default picture
      });
    }
  }, [isAuthenticated, user]);

  return (
    <>
      <div className='bg-[#f7fafc] min-h-screen '>
        <Navbar userData={userProp} />
        <Routes>  
          <Route path="/" element={<HomePage />} />
          <Route path="/overview" element={<ProtectedRoute><Overview /></ProtectedRoute> } />
          <Route path="/generator" element={<ProtectedRoute><Generator /></ProtectedRoute> } />
          <Route path='/auth' element={<AuthForm userData={userProp} setUserData={setUserProp} />} />
          <Route path='/profile' element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path='/upload' element={<ProtectedRoute><UploadFile /></ProtectedRoute>} />
        </Routes>
        <ToastContainer />
      </div>
    </>
  )
}

export default App