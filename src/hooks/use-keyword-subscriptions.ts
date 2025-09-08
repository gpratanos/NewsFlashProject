
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/context/auth-context';
import { getUserSubscriptions, addUserKeyword, removeUserKeyword } from '@/lib/user-subscriptions';

export function useKeywordSubscriptions() {
    const { user } = useAuth();
    const [keywords, setKeywords] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchKeywords = useCallback(async () => {
        if (user) {
            setLoading(true);
            const subscriptions = await getUserSubscriptions(user.uid);
            setKeywords(subscriptions.keywords || []);
            setLoading(false);
        } else {
            setKeywords([]);
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchKeywords();
    }, [fetchKeywords]);
    
    const addKeyword = async (keyword: string): Promise<boolean> => {
        if (!user) return false;
        const success = await addUserKeyword(user.uid, keyword);
        if (success) {
            setKeywords(prev => [...prev, keyword]);
        }
        return success;
    };
    
    const removeKeyword = async (keyword: string): Promise<boolean> => {
        if (!user) return false;
        const success = await removeUserKeyword(user.uid, keyword);
        if (success) {
            setKeywords(prev => prev.filter(k => k !== keyword));
        }
        return success;
    }

    return { keywords, addKeyword, removeKeyword, loading };
}
