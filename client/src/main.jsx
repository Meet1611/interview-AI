import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import AuthProvider from './contexts/AuthContexts.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
// import App_2 from './pages/InterviewQuestions.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId="913515817967-7cd97uind4pnhjeav1ck35eti7p97m5l.apps.googleusercontent.com">
        <AuthProvider>
          <App />
          {/* <App_2 /> */}
          {/* <ProfilePage /> */}
        </AuthProvider>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
