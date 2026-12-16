import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import MainPage from './main-page/MainPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MainPage />
  </StrictMode>,
);
