
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Search, Bookmark, Menu, Rss, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useSavedArticles } from '@/hooks/use-saved-articles';
import { useAuth } from '@/context/auth-context';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';


const navLinks = [
  { href: '/', label: 'Αρχική' },
  { href: '/feed', label: 'Ροή Ειδήσεων' },
  { href: '/categories', label: 'Κατηγορίες' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { savedArticleIds, isLoaded } = useSavedArticles();
  const { user, loading, logout } = useAuth();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchQuery = formData.get('search') as string;
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const navItemClasses = (href: string) => cn(
    'whitespace-nowrap transition-colors text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md text-sm font-medium',
    (pathname.startsWith(href) && href !== '/' || pathname === href) ? 'bg-red-700 font-bold' : ''
  );

  const UserMenu = () => {
    if (loading) {
      return null;
    }

    if (user) {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.email}`} alt={user.email || 'User'} />
                <AvatarFallback>{user.email ? user.email.charAt(0).toUpperCase() : 'U'}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">Προφίλ</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push('/profile')}>
              Το προφίλ μου
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push('/admin')}>
              Admin Panel
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout}>
              Αποσύνδεση
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
       <Button asChild variant="ghost" size="icon" className="text-white bg-red-600 hover:bg-red-700 hover:text-white">
          <Link href="/login" title="Σύνδεση / Εγγραφή">
              <User />
          </Link>
       </Button>
    )
  }

  const NavContent = () => (
    <>
      <div className="flex items-center gap-2">
        <UserMenu />
      </div>
      <nav className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-2 text-sm font-medium">
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={navItemClasses(href)}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="w-full md:w-auto pt-4 md:pt-0">
        <form onSubmit={handleSearch} className="relative">
          <Input
            type="search"
            name="search"
            placeholder="αναζήτηση με λέξη - κλειδί"
            className="w-full md:w-64 pl-10 bg-background border"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        </form>
      </div>
      <div className="flex items-center gap-2">
        <Link
          href="/saved"
          className={cn(
            'flex items-center gap-2 transition-colors whitespace-nowrap text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md text-sm font-medium',
            pathname === "/saved" ? 'bg-red-700 font-bold' : ''
          )}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Bookmark className="h-5 w-5" />
          <span className="whitespace-nowrap">Αποθηκευμένα Άρθρα</span>
          {isLoaded && savedArticleIds.length > 0 && (
              <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-red-600 text-xs font-bold">
                {savedArticleIds.length}
              </span>
          )}
        </Link>
      </div>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center px-4 sm:px-6 lg:px-8">
        <div className="hidden md:flex flex-1 items-center justify-start gap-2">
            <UserMenu />
            {navLinks.map(({ href, label }) => (
                <Link
                key={href}
                href={href}
                className={navItemClasses(href)}
                >
                {label}
                </Link>
            ))}
        </div>
         <div className="hidden md:flex items-center justify-end flex-1 gap-2">
             <form onSubmit={handleSearch} className="relative">
                <Input
                    type="search"
                    name="search"
                    placeholder="αναζήτηση με λέξη - κλειδί"
                    className="w-full md:w-64 pl-10 bg-background border"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </form>
             <Link
                href="/saved"
                className={cn(
                    'flex items-center gap-2 transition-colors whitespace-nowrap text-white bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md text-sm font-medium',
                    pathname === '/saved' ? 'bg-red-700 font-bold' : ''
                )}
                >
                <Bookmark className="h-5 w-5" />
                <span className="whitespace-nowrap">Αποθηκευμένα Άρθρα</span>
                 {isLoaded && savedArticleIds.length > 0 && (
                  <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-red-600 text-xs font-bold">
                    {savedArticleIds.length}
                  </span>
                )}
             </Link>
        </div>
        <div className="md:hidden flex-1 flex justify-end">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Εναλλαγή μενού πλοήγησης</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="p-6">
                    <div className="flex flex-col gap-6">
                      <NavContent />
                    </div>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
