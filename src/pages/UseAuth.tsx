import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useAuth = (timeout: number = 30* 60 * 1000) => { // Default timeout is 3 minutes
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem('access_token');
    const timestamp = sessionStorage.getItem('token_timestamp');

    if (!token || !timestamp) {
      navigate('/login');
      return;
    }

    const checkInactivity = () => {
      const currentTime = Date.now();
      const tokenTime = parseInt(timestamp, 10);

      if (currentTime - tokenTime > timeout) {
        sessionStorage.removeItem('access_token');
        sessionStorage.clear();
        sessionStorage.removeItem('token_timestamp');
        sessionStorage.removeItem('userRole');
        sessionStorage.removeItem('Role');
        navigate('/login');
      }
    };

    const resetTimer = () => {
      sessionStorage.setItem('token_timestamp', Date.now().toString());
    };

    const events = ['click', 'mousemove', 'keypress', 'scroll', 'keydown'];
    const handleUserActivity = () => {
      resetTimer();
      clearTimeout(inactivityTimeout);
      inactivityTimeout = setTimeout(checkInactivity, timeout);
    };

    let inactivityTimeout = setTimeout(checkInactivity, timeout);

    events.forEach(event => window.addEventListener(event, handleUserActivity));

    return () => {
      clearTimeout(inactivityTimeout);
      events.forEach(event => window.removeEventListener(event, handleUserActivity));
    };
  }, [navigate, timeout]); // Added timeout as a dependency
};

export default useAuth;
