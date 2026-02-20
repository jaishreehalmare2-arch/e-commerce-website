import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from './App';
import { CartProvider } from "./context/CartContext";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // important for carousel auto-slide

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
    <CartProvider>
     <App />
    </CartProvider>
   </BrowserRouter>
  </StrictMode>,
  
)
