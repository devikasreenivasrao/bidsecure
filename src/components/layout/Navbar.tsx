'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/Button';
import { Shield, ShieldAlert, ShieldCheck, Menu, X, User as UserIcon } from 'lucide-react';
import { useState, useEffect } from 'react';

import { Badge } from '@/components/ui/Badge';

export default function Navbar() {
  const { currentUser, logout, xssVulnerableMode, toggleXssMode, checkSession } = useStore();
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkSession();
  }, [checkSession]);

  const navLinks = [
    { name: 'Auctions', path: '/auctions' },
    ...(currentUser ? [{ name: 'Create Auction', path: '/create' }] : []),
    ...(currentUser ? [{ name: 'Dashboard', path: '/dashboard' }] : []),
    ...(currentUser?.role === 'ADMIN' ? [
      { name: 'Admin', path: '/admin' },
      { name: 'Security Center', path: '/security' }
    ] : []),
  ];

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 glass">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Shield className="h-6 w-6 text-primary" />
              <span className="font-bold tracking-tight text-lg">BidSecure</span>
            </Link>
            
            <div className="hidden md:block ml-10">
              <div className="flex items-baseline space-x-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      pathname === link.path
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            {/* Security Simulation Toggles */}
            <div className="relative group">
              {xssVulnerableMode ? (
                 <Button
                 variant="destructive"
                 size="sm"
                 onClick={toggleXssMode}
                 className="flex items-center gap-1 text-xs font-bold animate-pulse"
               >
                 <ShieldAlert className="h-3 w-3" />
                 ⚠️ VULNERABLE MODE ACTIVE
               </Button>
              ) : (
                <Button
                variant="outline"
                size="sm"
                onClick={toggleXssMode}
                className="flex items-center gap-1 text-xs border-success/50 text-success hover:bg-success/10 hover:text-success"
              >
                <ShieldCheck className="h-3 w-3" />
                🟢 SAFE MODE
              </Button>
              )}
              
              <div className="absolute top-full mt-2 right-0 hidden group-hover:block w-48 p-2 bg-card border border-border rounded-md shadow-lg text-xs z-50">
                {xssVulnerableMode 
                  ? "Inputs are NOT sanitized. XSS payloads will execute." 
                  : "Inputs are sanitized and protected against XSS."}
              </div>
            </div>

            {currentUser ? (
              <div className="flex items-center gap-3 ml-4">
                <Badge variant={currentUser.role === 'ADMIN' ? 'destructive' : 'secondary'} className="text-xs">
                   {currentUser.role === 'ADMIN' ? '🔴 Admin Mode' : '🟢 User Mode'}
                </Badge>
                <div className="flex items-center gap-2 border-l border-border pl-3">
                  <UserIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{currentUser.name}</span>
                </div>
                <Button variant="outline" size="sm" onClick={logout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-4">
                <Link href="/login" passHref>
                  <Button variant="default" size="sm">
                    Sign in
                  </Button>
                </Link>
              </div>
            )}
          </div>
          
          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  pathname === link.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="pt-4 pb-2 border-t border-border flex flex-col gap-2 px-3">
              <Button
                variant={xssVulnerableMode ? 'destructive' : 'outline'}
                className="w-full justify-start"
                onClick={toggleXssMode}
              >
                {xssVulnerableMode ? 'Disable Vulnerable Mode' : 'Enable Vulnerable Mode'}
              </Button>
            </div>
            
            <div className="pt-4 pb-3 border-t border-border px-3">
              {currentUser ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 px-2">
                    <UserIcon className="h-5 w-5 text-muted-foreground" />
                    <span className="text-base font-medium">{currentUser.name}</span>
                  </div>
                  <Button variant="outline" className="w-full justify-start" onClick={() => { logout(); setIsMobileMenuOpen(false); }}>
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href="/login" passHref className="w-full">
                    <Button variant="default" className="w-full justify-start" onClick={() => setIsMobileMenuOpen(false)}>
                      Sign in
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
