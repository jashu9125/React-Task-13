import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ShowroomProvider } from "./ShowroomContext";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShowroomProvider>
       <App />
    </ShowroomProvider>
   
  </StrictMode>,
)
