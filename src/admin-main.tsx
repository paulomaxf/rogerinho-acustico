/** Admin Entry Point - Separate admin app */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AdminPage from './components/admin/AdminPage';
import './index.css';

// Initialize admin app
const rootElement = document.getElementById('admin-root');
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(
    <StrictMode>
      <AdminPage />
    </StrictMode>
  );
}