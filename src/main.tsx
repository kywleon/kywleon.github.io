import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './style.css';

const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;

// The published page already contains the HTML (see prerender.tsx); the dev server starts empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
