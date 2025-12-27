import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import KanbanPage from './pages/KanbanPage.jsx';
import RequestCreatePage from './pages/RequestCreatePage.jsx';
import EquipmentPage from './pages/EquipmentPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import TeamsPage from './pages/TeamsPage.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!isAuthPage && <Navbar />}
      <main className={!isAuthPage ? 'max-w-6xl mx-auto px-6 pb-16 flex-1 w-full' : 'flex-1 w-full'}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />

          <Route
            path="/kanban"
            element={(
              <ProtectedRoute>
                <KanbanPage />
              </ProtectedRoute>
            )}
          />

          <Route
            path="/requests/new"
            element={(
              <ProtectedRoute>
                <RequestCreatePage />
              </ProtectedRoute>
            )}
          />

          <Route
            path="/equipment"
            element={(
              <ProtectedRoute>
                <EquipmentPage />
              </ProtectedRoute>
            )}
          />

          <Route
            path="/calendar"
            element={(
              <ProtectedRoute>
                <CalendarPage />
              </ProtectedRoute>
            )}
          />

          <Route
            path="/teams"
            element={(
              <ProtectedRoute>
                <TeamsPage />
              </ProtectedRoute>
            )}
          />

          <Route
            path="/overview"
            element={(
              <ProtectedRoute>
                <OverviewPage />
              </ProtectedRoute>
            )}
          />

          <Route path="*" element={<Navigate to="/kanban" replace />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
