import React, { useState } from 'react';
import { ViewType, UserProfile, AssessmentResult, MigrationJob } from './types';
import { defaultUser, sampleAssessmentResult, sampleMigrationJobs } from './data/sampleData';
import { I18nProvider } from './context/I18nContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { PublicHeader } from './components/PublicHeader';
import { LoginModal } from './components/LoginModal';
import { LandingPage } from './components/LandingPage';
import { AssessmentFlow } from './components/AssessmentFlow';
import { AssessmentResults } from './components/AssessmentResults';
import { Dashboard } from './components/Dashboard';
import { MigrationCenter } from './components/MigrationCenter';
import { SecureWorkspace } from './components/SecureWorkspace';
import { CostControlCenter } from './components/CostControlCenter';
import { LearningHub } from './components/LearningHub';
import { AICopilot } from './components/AICopilot';
import { BillingPlans } from './components/BillingPlans';
import { SettingsTeam } from './components/SettingsTeam';
import { PartnerPortal } from './components/PartnerPortal';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult>(sampleAssessmentResult);
  const [migrationJobs, setMigrationJobs] = useState<MigrationJob[]>(sampleMigrationJobs);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleNavigate = (view: ViewType) => {
    // Public pages allowed without login: landing, billing, partner
    const isPublicPage = view === 'landing' || view === 'billing' || view === 'partner';
    if (!isLoggedIn && !isPublicPage) {
      setLoginModalOpen(true);
      return;
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogin = (updatedUser?: Partial<UserProfile>) => {
    if (updatedUser) {
      setUser(prev => ({ ...prev, ...updatedUser }));
    }
    setIsLoggedIn(true);
    setLoginModalOpen(false);
    setCurrentView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAssessmentComplete = (result: AssessmentResult) => {
    setAssessmentResult(result);
    setIsLoggedIn(true);
    setCurrentView('results');
  };

  const showPublicHeader = !isLoggedIn || currentView === 'landing';
  const showInternalNavbar = isLoggedIn && currentView !== 'landing';

  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-teal-500 selection:text-white transition-colors duration-200">
          
          {/* Public Top Header */}
          {showPublicHeader && (
            <PublicHeader 
              onNavigate={handleNavigate}
              isLoggedIn={isLoggedIn}
              onOpenLogin={() => setLoginModalOpen(true)}
              onLogout={handleLogout}
              user={user}
            />
          )}

          {/* Internal Application OS Sidebar & Top Header Navigation */}
          {showInternalNavbar && (
            <Navbar 
              currentView={currentView}
              onNavigate={handleNavigate}
              user={user}
              isCollapsed={sidebarCollapsed}
              onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
              onLogout={handleLogout}
            />
          )}

          {/* Main Content Area: Full Width for Public Pages, Sidebar Offset inside App */}
          <main className={`flex-1 transition-all duration-300 ${showInternalNavbar ? (sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64') : 'w-full'}`}>
            {currentView === 'landing' && (
              <LandingPage 
                onStartAssessment={() => handleNavigate('assessment')}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'assessment' && (
              <AssessmentFlow 
                onComplete={handleAssessmentComplete}
                onCancel={() => handleNavigate('landing')}
              />
            )}

            {currentView === 'results' && (
              <AssessmentResults 
                result={assessmentResult}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'dashboard' && (
              <Dashboard 
                user={user}
                migrationJobs={migrationJobs}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'migration' && (
              <MigrationCenter 
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'workspace' && (
              <SecureWorkspace 
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'cost' && (
              <CostControlCenter 
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'learning' && (
              <LearningHub 
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'copilot' && (
              <AICopilot 
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'billing' && (
              <BillingPlans 
                user={user}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'settings' && (
              <SettingsTeam 
                user={user}
                onNavigate={handleNavigate}
              />
            )}

            {currentView === 'partner' && (
              <PartnerPortal 
                onNavigate={handleNavigate}
              />
            )}
          </main>

          {/* Login Modal */}
          <LoginModal 
            isOpen={loginModalOpen}
            onClose={() => setLoginModalOpen(false)}
            onLogin={handleLogin}
          />

        </div>
      </I18nProvider>
    </ThemeProvider>
  );
}


