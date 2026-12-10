import { createRoot } from 'react-dom/client';
import AdminPage from './components/admin/AdminPage';

createRoot(document.getElementById('admin-root')!).render(<AdminPage />);