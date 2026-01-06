import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Header from "./components/Header"
import "../src/index.css";
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Header />
   <main>
    <App />
    </main> 
  </StrictMode>,
)
