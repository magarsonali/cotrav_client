// firebase.ts
import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: "AIzaSyCd6NfGT1rR-1keNUQrgcyufO6MPCKDGZI",
  authDomain: "pushnotifications-597a8.firebaseapp.com",
  projectId: "pushnotifications-597a8",
  storageBucket: "pushnotifications-597a8.firebasestorage.app",
  messagingSenderId: "518250873641",
  appId: "1:518250873641:web:08b68fa0a1c0cbc2fbad38",
  measurementId: "G-45S0GNM86J"
};


const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

const generateToken = async (): Promise<string | null> => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      const token = await getToken(messaging, {
        vapidKey: 'YOUR_VAPID_KEY'
      });
      return token;
    } else {
      return null;
    }
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

const listenForMessages = () => {
  onMessage(messaging, (payload) => {
    console.log('Message received. ', payload);
    alert(`New Notification: ${payload.notification?.title}`);
  });
};

const firebase = { generateToken, listenForMessages };
export default firebase;
