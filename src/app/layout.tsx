import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import './globals.css';
import { DM_Sans, Roboto_Slab, Gloock } from 'next/font/google';
import { cn } from '@/lib/utils';
import { AuthProvider } from '@/context/auth-context';

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500', '700'],
});

const robotoSlab = Roboto_Slab({
  subsets: ['latin'],
  variable: '--font-roboto-slab',
  weight: ['700'],
});

const gloock = Gloock({
  subsets: ['latin'],
  variable: '--font-gloock',
  weight: ['400'],
});

export const metadata: Metadata = {
  title: 'The Newsroom - Η καθημερινή σας ενημέρωση',
  description: 'Τα τελευταία νέα, κατηγοριοποιημένα και συνοψισμένα για εσάς.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el" className={cn(dmSans.variable, robotoSlab.variable, gloock.variable, 'h-full')}>
      <body className="font-body antialiased flex flex-col min-h-screen bg-muted/20">
          <AuthProvider>
            {children}
          </AuthProvider>
          <Toaster />
      </body>
    </html>
  );
}
