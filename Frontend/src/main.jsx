import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import {BrowserRouter} from "react-router";
import {Toaster} from "react-hot-toast";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    <Toaster
      toastOptions={{
        style: {
          background: "#1a1a1a",
          color: "#f8f8f8",
          border: "1px solid #2e2e2e",
          borderRadius: "10px",
        },
      }}
    />
    </BrowserRouter>
  </StrictMode>,
)
