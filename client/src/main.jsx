import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// ✅ IMPORT THIS
import { AuthProvider } from './context/AuthContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* ✅ WRAP APP */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);