import React from 'react';
import { createRoot } from 'react-dom/client';
import Config from './Config.jsx';
import './config.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Config />
  </React.StrictMode>
);
