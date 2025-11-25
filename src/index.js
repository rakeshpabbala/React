import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Stopwatch from './Stopwatch';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Stopwatch />
  </React.StrictMode>
);

reportWebVitals();