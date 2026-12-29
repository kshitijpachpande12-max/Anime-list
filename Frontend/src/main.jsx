import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router';
import { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        toastOptions={{
          style: {
            background: '#201914',
            color: '#f5f1e9',
            border: '2px solid #f5f1e9',
            borderRadius: '2px',
            boxShadow: '4px 4px 0 #f76046',
            fontFamily: '"Space Grotesk", system-ui, sans-serif',
          },
        }}
      />
    </BrowserRouter>
  </StrictMode>,
);
