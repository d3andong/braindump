import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import LandingPage from './components/LandingPage';
import AuthForm from './components/AuthForm';
import BraindumpApp from './components/BraindumpApp';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
      if (currentUser) {
        setShowAuth(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#F5F0E8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'Georgia, serif',
        fontSize: '1.25rem',
        color: '#6B5344'
      }}>
        Loading...
      </div>
    );
  }

  // User is logged in → show app
  if (user) {
    return <BraindumpApp user={user} />;
  }

  // User is not logged in
  if (showAuth) {
    return <AuthForm onBack={() => setShowAuth(false)} />;
  }

  // Show landing page
  return <LandingPage onGetStarted={() => setShowAuth(true)} />;
}
