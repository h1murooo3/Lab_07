import { lazy, Suspense } from 'react';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import ErrorFallback from './components/ErrorFallback';
import LoadingSpinner from './components/LoadingSpinner';

// Lazy loaded components
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Profile = lazy(() => import('./pages/Profile'));

function Home() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Welcome to Home Page</h1>
      <p>This page loads immediately (not lazy loaded)</p>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <div>
        <nav style={{ 
          backgroundColor: '#333', 
          padding: '1rem',
          marginBottom: '2rem'
        }}>
          <ul style={{ 
            listStyle: 'none', 
            display: 'flex', 
            gap: '2rem',
            justifyContent: 'center'
          }}>
            <li>
              <Link 
                to="/" 
                style={{ color: 'white', textDecoration: 'none' }}
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/dashboard" 
                style={{ color: 'white', textDecoration: 'none' }}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link 
                to="/settings" 
                style={{ color: 'white', textDecoration: 'none' }}
              >
                Settings
              </Link>
            </li>
            <li>
              <Link 
                to="/profile" 
                style={{ color: 'white', textDecoration: 'none' }}
              >
                Profile
              </Link>
            </li>
          </ul>
        </nav>

        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </ErrorBoundary>
  );
}

export default App;

