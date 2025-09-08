
'use client';

import { useEffect } from 'react';
import { getMessaging, getToken } from 'firebase/messaging';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase'; // Import db directly

const firebaseConfig = {"apiKey":"some-api-key","authDomain":"newsroom-2024.firebaseapp.com","projectId":"newsroom-2024","storageBucket":"newsroom-2024.appspot.com","messagingSenderId":"367258383836","appId":"1:367258383836:web:600e84c9651a82d00c3b53"};

const useFcm = () => {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
    const messaging = getMessaging(app);

    const activate = async () => {
      if (Notification.permission === 'granted') {
        await setupToken();
      } else if (Notification.permission !== 'denied') {
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          await setupToken();
        }
      }
    };
    
    const setupToken = async () => {
        try {
            const currentToken = await getToken(messaging, { vapidKey: 'BMD5j7sL3y8Gq7i_LqjPjL8-wQ_kCg3Z3J_v5HjG2tZ-s_U_kI5A5D5A5j_vQzXqW8b_yE4FwYgX' });
            if (currentToken) {
                const tokenDocRef = doc(db, 'fcmTokens', currentToken);
                await setDoc(tokenDocRef, { 
                    createdAt: serverTimestamp(),
                    ua: navigator.userAgent
                }, { merge: true });
                console.log('FCM Token stored.');
            } else {
                console.log('No registration token available. Request permission to generate one.');
            }
        } catch(err) {
            console.error('An error occurred while retrieving token. ', err);
        }
    };

    const timer = setTimeout(() => {
        activate();
    }, 5000); // 5 seconds delay

    return () => clearTimeout(timer);
  }, []);
};

export default useFcm;
