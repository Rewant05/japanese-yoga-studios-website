import { lazy, Suspense } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { RouterProvider, usePathname } from './router';

const About = lazy(() => import('./pages/About').then(module => ({ default: module.About })));
const Classes = lazy(() => import('./pages/Classes').then(module => ({ default: module.Classes })));
const Instructors = lazy(() => import('./pages/Instructors').then(module => ({ default: module.Instructors })));
const Schedule = lazy(() => import('./pages/Schedule').then(module => ({ default: module.Schedule })));
const Contact = lazy(() => import('./pages/Contact').then(module => ({ default: module.Contact })));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then(module => ({ default: module.PrivacyPolicy })));
const TermsOfUse = lazy(() => import('./pages/TermsOfUse').then(module => ({ default: module.TermsOfUse })));

function CurrentRoute() {
  const pathname = usePathname();

  switch (pathname) {
    case '/about':
      return <About />;
    case '/classes':
      return <Classes />;
    case '/instructors':
      return <Instructors />;
    case '/schedule':
      return <Schedule />;
    case '/contact':
      return <Contact />;
    case '/privacy-policy':
      return <PrivacyPolicy />;
    case '/terms-of-use':
      return <TermsOfUse />;
    default:
      return <Home />;
  }
}

function App() {
  return (
    <RouterProvider>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: 'var(--color-bg-ivory)' }} />}>
            <CurrentRoute />
          </Suspense>
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}

export default App;
