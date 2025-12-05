import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import Contextshare from './context/Contextshare.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
    <GoogleOAuthProvider clientId='766379841377-k5fah6s54kcftne3gbjm2jdkhopl3nou.apps.googleusercontent.com' > 
    <Contextshare>
      <App/> 
      </Contextshare>
       </GoogleOAuthProvider>
  </BrowserRouter>
   
    
  
  </StrictMode>
)
