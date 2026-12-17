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
            background: '#1f1c19',
            color: '#f3eee7',
            border: '1px solid #3a3530',
            borderRadius: '8px',
          },
        }}
      />
    </BrowserRouter>
  </StrictMode>,
);
