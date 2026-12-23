import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { IndustryPortal } from './pages/industry/IndustryPortal';
import { InstitutionPortal } from './pages/institution/InstitutionPortal';
import { StudentPortal } from './pages/student/StudentPortal';
import { AppProvider, useApp } from './store/AppContext';

const AppRouter: React.FC = () => {
  const { page, navigatePage, loginAs, toast, clearToast } = useApp();

  return (
    <>
      {page === 'landing' && <LandingPage onGoLogin={() => navigatePage('login')} />}
      {page === 'login' && (
        <LoginPage
          onBack={() => navigatePage('landing')}
          onLogin={(role, email) => loginAs(role, email)}
        />
      )}
      {page === 'student' && <StudentPortal />}
      {page === 'industry' && <IndustryPortal />}
      {page === 'institution' && <InstitutionPortal />}

      {/* Subtle Enterprise Toast Notification */}
      {toast ? (
        <div
          className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-2.5 rounded-xl border border-sky-400/30 bg-navy-850/95 px-4 py-3 text-xs font-medium text-white shadow-elevated backdrop-blur-md animate-fade-in-up"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="flex-1">{toast}</span>
          <button
            type="button"
            onClick={clearToast}
            className="text-steel-400 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
    </>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
};

export default App;
