import { lazy, Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, Redirect, useLocation } from 'wouter';
import { I18nProvider } from '@/lib/i18n';
import { AdminAuthProvider, useAdminAuth } from '@/lib/admin-auth';
import { PageViewTracker } from '@/components/PageViewTracker';
import { BiasAssistantWidget } from '@/components/BiasAssistantWidget';

// Eagerly load Home for instant first paint
import Home from '@/pages/home';

// Lazy-load secondary public routes
const Services = lazy(() => import('@/pages/services'));
const AIStudio = lazy(() => import('@/pages/ai-studio'));
const Work = lazy(() => import('@/pages/work'));
const StartProject = lazy(() => import('@/pages/start-project'));
const MarketingHub = lazy(() => import('@/pages/marketing'));
const MarketingServiceDetail = lazy(() => import('@/pages/marketing/service-detail'));
const NotFound = lazy(() => import('@/pages/not-found'));

// Lazy-load admin routes so Recharts & dashboard code stay out of the public bundle
const AdminLogin = lazy(() => import('@/pages/admin/login'));
const AdminDashboard = lazy(() => import('@/pages/admin/dashboard'));
const AdminAnalytics = lazy(() => import('@/pages/admin/analytics'));
const AdminLeads = lazy(() => import('@/pages/admin/leads'));
const AdminMarketing = lazy(() => import('@/pages/admin/marketing'));
const AdminBlog = lazy(() => import('@/pages/admin/blog'));
const AdminPortfolio = lazy(() => import('@/pages/admin/portfolio'));
const AdminPages = lazy(() => import('@/pages/admin/pages'));
const AdminMedia = lazy(() => import('@/pages/admin/media'));
const AdminAiKeys = lazy(() => import('@/pages/admin/ai-keys'));
const AdminUsers = lazy(() => import('@/pages/admin/users'));
const AdminSystem = lazy(() => import('@/pages/admin/system'));

const queryClient = new QueryClient();

function PageFallback() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="wbias-page-fallback"
    >
      <img
        src={`${import.meta.env.BASE_URL}brand/wbias-mark.webp`}
        alt="WBIAS"
        width={48}
        height={48}
        className="wbias-page-fallback-logo"
      />
      <div className="adm-loading-spinner" />
    </div>
  );
}

function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAdminAuth();
  const [location] = useLocation();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="adm-loading-spinner" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to={`/admin/login?from=${encodeURIComponent(location)}`} />;
  }

  return <>{children}</>;
}

function Router() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Switch>
        {/* Public routes */}
        <Route path="/" component={Home} />
        <Route path="/services" component={Services} />
        <Route path="/ai-studio" component={AIStudio} />
        <Route path="/work" component={Work} />
        <Route path="/start-project" component={StartProject} />
        <Route path="/marketing" component={MarketingHub} />
        <Route path="/marketing/:slug" component={MarketingServiceDetail} />

        {/* Admin auth */}
        <Route path="/admin/login" component={AdminLogin} />

        {/* Admin protected routes */}
        <Route path="/admin">
          {() => <Redirect to="/admin/dashboard" />}
        </Route>
        <Route path="/admin/dashboard">
          {() => (
            <AdminGuard>
              <AdminDashboard />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/analytics">
          {() => (
            <AdminGuard>
              <AdminAnalytics />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/leads">
          {() => (
            <AdminGuard>
              <AdminLeads />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/marketing">
          {() => (
            <AdminGuard>
              <AdminMarketing />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/blog">
          {() => (
            <AdminGuard>
              <AdminBlog />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/portfolio">
          {() => (
            <AdminGuard>
              <AdminPortfolio />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/pages">
          {() => (
            <AdminGuard>
              <AdminPages />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/media">
          {() => (
            <AdminGuard>
              <AdminMedia />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/ai-keys">
          {() => (
            <AdminGuard>
              <AdminAiKeys />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/users">
          {() => (
            <AdminGuard>
              <AdminUsers />
            </AdminGuard>
          )}
        </Route>
        <Route path="/admin/system">
          {() => (
            <AdminGuard>
              <AdminSystem />
            </AdminGuard>
          )}
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <AdminAuthProvider>
          <I18nProvider>
            <TooltipProvider>
              <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
                <PageViewTracker />
                <Router />
                <BiasAssistantWidget />
              </WouterRouter>
              <Toaster />
            </TooltipProvider>
          </I18nProvider>
        </AdminAuthProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}

export default App;
