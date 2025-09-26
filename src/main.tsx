import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import "animate.css"
import { ToastContainer, Zoom } from 'react-toastify'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <ToastContainer
      position='top-center'
      pauseOnHover={false}
      closeOnClick
      autoClose={3000} 
      hideProgressBar
    transition={Zoom}
      />
  </StrictMode>,
)
