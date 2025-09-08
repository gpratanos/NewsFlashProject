
'use client';

import Footer from "./footer";
import Header from "./header";
import useFcm from "@/hooks/use-fcm";


export default function SiteLayout({ children }: { children: React.ReactNode }) {
    useFcm(); // Initialize Firebase Cloud Messaging
    
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
            <Footer />
        </div>
    )
}
