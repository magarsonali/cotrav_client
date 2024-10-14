// import { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const useAuth = (timeout: number = 30* 60 * 1000) => { // Default timeout is 3 minutes
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem('access_token');
//     const timestamp = localStorage.getItem('token_timestamp');

//     if (!token || !timestamp) {
//       navigate('/');
//       return;
//     }
//     console.log('token', token);
    

//     const checkInactivity = () => {
//       const currentTime = Date.now();
//       const tokenTime = parseInt(timestamp, 10);

//       if (currentTime - tokenTime > timeout) {
//         localStorage.removeItem('access_token');
//         localStorage.clear();
//         localStorage.removeItem('token_timestamp');
//         localStorage.removeItem('userRole');
//         localStorage.removeItem('Role');
//         navigate('/');
//       }
//     };

//     const resetTimer = () => {
//       localStorage.setItem('token_timestamp', Date.now().toString());
//     };

//     const events = ['click', 'mousemove', 'keypress', 'scroll', 'keydown'];
//     const handleUserActivity = () => {
//       resetTimer();
//       clearTimeout(inactivityTimeout);
//       inactivityTimeout = setTimeout(checkInactivity, timeout);
//     };

//     let inactivityTimeout = setTimeout(checkInactivity, timeout);

//     events.forEach(event => window.addEventListener(event, handleUserActivity));

//     return () => {
//       clearTimeout(inactivityTimeout);
//       events.forEach(event => window.removeEventListener(event, handleUserActivity));
//     };
//   }, [navigate, timeout]); // Added timeout as a dependency
// };

// export default useAuth;

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const useAuth = (timeout: number = 30 * 60 * 1000) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch token and timestamp from localStorage
    const token = localStorage.getItem('access_token');
    const timestamp = localStorage.getItem('token_timestamp');

    // console.log('Token:', token); // Debugging: log token
    // console.log('Timestamp:', timestamp); // Debugging: log timestamp

    if (!token || !timestamp) {
      // console.log('No token or timestamp found, redirecting to login');
      navigate('/'); // Redirect to login if no token or timestamp
      return;
    }

    const checkInactivity = () => {
      const currentTime = Date.now();
      const tokenTime = parseInt(timestamp, 10);

      // console.log('Checking inactivity. Current time:', currentTime, 'Token time:', tokenTime); // Debugging

      if (currentTime - tokenTime > timeout) {
        console.log('Session expired due to inactivity');
        localStorage.removeItem('access_token');
        localStorage.clear();
        navigate('/');
      }
    };

    const resetTimer = () => {
      const currentTime = Date.now().toString();
      localStorage.setItem('token_timestamp', currentTime);
      // console.log('Timer reset, new timestamp:', currentTime); // Debugging
    };

    // Set inactivity check timer
    let inactivityTimeout = setTimeout(checkInactivity, timeout);

    const handleUserActivity = () => {
      resetTimer();
      clearTimeout(inactivityTimeout);
      inactivityTimeout = setTimeout(checkInactivity, timeout);
    };

    const events = ['click', 'mousemove', 'keypress', 'scroll', 'keydown'];

    events.forEach(event => window.addEventListener(event, handleUserActivity));

    return () => {
      clearTimeout(inactivityTimeout);
      events.forEach(event => window.removeEventListener(event, handleUserActivity));
    };
  }, [navigate, timeout]);
};

export default useAuth;

