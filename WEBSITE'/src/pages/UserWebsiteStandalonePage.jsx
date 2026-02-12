import React, { useEffect, useState } from 'react';
import RequestFormPage from './RequestFormPage';
import UserWebsiteContent from './UserWebsiteContent';

const getViewFromLocation = () => {
  if (typeof window === 'undefined') return 'home';
  return window.location.pathname === '/forms' ? 'forms' : 'home';
};

const UserWebsiteStandalonePage = () => {
  const [view, setView] = useState(getViewFromLocation());

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handlePopState = () => {
      setView(getViewFromLocation());
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path) => {
    if (typeof window === 'undefined') return;
    if (window.location.pathname === path) return;
    window.history.pushState(null, '', path);
    setView(getViewFromLocation());
  };

  if (view === 'forms') {
    return <RequestFormPage onBack={() => navigateTo('/')} />;
  }

  return (
    <div className="page page-shell user-site-page user-site-standalone">
      <UserWebsiteContent onOpenFormsPage={() => navigateTo('/forms')} />
    </div>
  );
};

export default UserWebsiteStandalonePage;
