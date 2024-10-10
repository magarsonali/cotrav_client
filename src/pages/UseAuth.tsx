import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useAuth = (timeout: number = 30 * 60 * 1000) => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem('access_token');
    const timestamp = localStorage.getItem('token_timestamp'); // Use localStorage for timestamp

    if (!token || !timestamp) {
      navigate('/login');
      return;
    }

    const checkInactivity = () => {
      const currentTime = Date.now();
      const tokenTime = parseInt(timestamp || '', 10);

      if (currentTime - tokenTime > timeout) {
        sessionStorage.clear(); // Clear sessionStorage only on timeout
        localStorage.removeItem('token_timestamp'); // Remove from localStorage as well
        navigate('/login');
      }
    };

    const resetTimer = () => {
      const currentTime = Date.now().toString();
      localStorage.setItem('token_timestamp', currentTime); // Sync timestamp across tabs
    };

    const events = ['click', 'mousemove', 'keypress', 'scroll', 'keydown'];
    const handleUserActivity = () => {
      resetTimer(); // Reset session timestamp on user activity
      clearTimeout(inactivityTimeout);
      inactivityTimeout = setTimeout(checkInactivity, timeout);
    };

    let inactivityTimeout = setTimeout(checkInactivity, timeout);

    events.forEach(event => window.addEventListener(event, handleUserActivity));

    return () => {
      clearTimeout(inactivityTimeout);
      events.forEach(event => window.removeEventListener(event, handleUserActivity));
    };
  }, [navigate, timeout]);

  useEffect(() => {
    // Listen for `localStorage` changes across tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token_timestamp') {
        const newTimestamp = e.newValue;
        const token = sessionStorage.getItem('access_token');
        if (!token || !newTimestamp || Date.now() - parseInt(newTimestamp || '', 10) > timeout) {
          sessionStorage.clear();
          navigate('/login');
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [navigate, timeout]);
};

export default useAuth;
