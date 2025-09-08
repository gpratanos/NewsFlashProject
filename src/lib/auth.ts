
import { auth } from './firebase';
import { 
  onAuthStateChanged, 
  User, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';


// This file is kept for simplicity, but the main logic is now in context/auth-context.tsx
// to better align with Next.js App Router and client components.

// You can export functions from here if you need to use auth logic in Server Actions
// or other server-side contexts in the future.

export const signUpUser = (email:string, pass:string) => createUserWithEmailAndPassword(auth, email, pass);
export const signInUser = (email:string, pass:string) => signInWithEmailAndPassword(auth, email, pass);
export const signOutUser = () => signOut(auth);
