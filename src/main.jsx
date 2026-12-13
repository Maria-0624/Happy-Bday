import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { applyTheme } from './utils/applyTheme';
import './styles/global.css';
import './styles/pages.css';
import './styles/animations.css';
import './styles/responsive.css';

applyTheme();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
