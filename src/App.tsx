import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { StatusMessage } from './components/ui/StatusMessage/StatusMessage';
import { AuthProvider } from './contexts/AuthProvider';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { MainLayout } from './templates/MainLayout/MainLayout';

const AdminLayout = lazy(() =>
  import('./templates/AdminLayout/AdminLayout').then((module) => ({ default: module.AdminLayout })),
);
const AdminPage = lazy(() => import('./pages/AdminPage/AdminPage').then((module) => ({ default: module.AdminPage })));

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<StatusMessage variant="loading" title="Carregando..." />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<CatalogPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          <Route
            path="admin"
            element={
              <AuthProvider>
                <AdminLayout />
              </AuthProvider>
            }
          >
            <Route index element={<AdminPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
