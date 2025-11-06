import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
// 1. Apne Provider ko import karein
import { FavoritesProvider } from './contexts/FavoritesContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. <App /> ko Provider se wrap kar dein */}
    <FavoritesProvider>
      <App />
    </FavoritesProvider>
  </React.StrictMode>
);