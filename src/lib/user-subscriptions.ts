
'use server';

import { db } from './firebase';
import { doc, getDoc, setDoc, updateDoc, arrayUnion, arrayRemove, FieldValue } from 'firebase/firestore';

// This is a server-side representation. The client-side hook will handle the state.
export interface KeywordSubscriptions {
    keywords: string[];
}

export async function getUserSubscriptions(userId: string): Promise<KeywordSubscriptions> {
    const docRef = doc(db, 'userSubscriptions', userId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return docSnap.data() as KeywordSubscriptions;
    } else {
        // Return a default object if no subscriptions found
        return { keywords: [] };
    }
}

export async function addUserKeyword(userId: string, keyword: string): Promise<boolean> {
    if (!userId || !keyword) return false;
    const docRef = doc(db, 'userSubscriptions', userId);
    
    try {
        const docSnap = await getDoc(docRef);
        if (!docSnap.exists()) {
            await setDoc(docRef, { keywords: [keyword] });
        } else {
            await updateDoc(docRef, {
                keywords: arrayUnion(keyword)
            });
        }
        return true;
    } catch (error) {
        console.error("Error adding keyword: ", error);
        return false;
    }
}

export async function removeUserKeyword(userId: string, keyword: string): Promise<boolean> {
     if (!userId || !keyword) return false;
    const docRef = doc(db, 'userSubscriptions', userId);
    
    try {
        await updateDoc(docRef, {
            keywords: arrayRemove(keyword)
        });
        return true;
    } catch (error) {
        console.error("Error removing keyword: ", error);
        return false;
    }
}
