'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect, useRef } from 'react';
import {
  Bell,
  Home,
  Package,
  Package2,
  PackageSearch,
  ClipboardList,
  Search,
  PanelLeft,
} from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { orders, supplyRequests, alerts } from '@/lib/data';
import type { Order, SupplyRequest, Alert } from '@/lib/types';

interface SearchResult {
    type: string;
    id: string;
    title: string;
    url: string;
}

const MobileNavLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => {
    const pathname = usePathname();
    const isActive = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));

    return (
        <Link
            href={href}
            className={`flex items-center gap-4 px-2.5 ${isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
        >
            {icon}
            {label}
        </Link>
    );
};

export default function AppHeader() {
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');
  const navLinks = [
    { href: '/dashboard', icon: <Home className="h-5 w-5" />, label: 'Dashboard' },
    { href: '/orders', icon: <PackageSearch className="h-5 w-5" />, label: 'Orders' },
    { href: '/packages/log', icon: <Package className="h-5 w-5" />, label: 'Log Package' },
    { href: '/requests', icon: <ClipboardList className="h-5 w-5" />, label: 'Requests' },
    { href: '/alerts', icon: <Bell className="h-5 w-5" />, label: 'Alerts' },
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const lowercasedQuery = searchQuery.toLowerCase();

      const filteredOrders = orders
        .filter(o => o.orderNumber.toLowerCase().includes(lowercasedQuery) || o.vendor.toLowerCase().includes(lowercasedQuery))
        .map(o => ({ type: 'Order', id: o.id, title: `Order ${o.orderNumber} - ${o.vendor}`, url: `/orders/${o.id}` }));

      const filteredRequests = supplyRequests
        .filter(r => r.itemName.toLowerCase().includes(lowercasedQuery) || r.requester.toLowerCase().includes(lowercasedQuery))
        .map(r => ({ type: 'Request', id: r.id, title: `Request: ${r.itemName}`, url: `/requests` }));

      const filteredAlerts = alerts
        .filter(a => a.message.toLowerCase().includes(lowercasedQuery))
        .map(a => ({ type: 'Alert', id: a.id, title: a.message, url: `/alerts` }));

      setSearchResults([...filteredOrders, ...filteredRequests, ...filteredAlerts]);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

   useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchRef]);

  const handleResultClick = () => {
    setSearchQuery('');
    setSearchResults([]);
    setIsSearchFocused(false);
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="#"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <Package2 className="h-5 w-5 transition-all group-hover:scale-110" />
              <span className="sr-only">MedTrack</span>
            </Link>
            {navLinks.map(link => <MobileNavLink key={link.href} {...link} />)}
          </nav>
        </SheetContent>
      </Sheet>

      <div ref={searchRef} className="relative ml-auto flex-1 md:grow-0">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search..."
          className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsSearchFocused(true)}
        />
        {isSearchFocused && searchResults.length > 0 && (
          <div className="absolute top-12 z-10 w-full rounded-lg border bg-background shadow-lg md:w-[320px]">
            <ul className="py-1">
              {searchResults.map((result) => (
                <li key={`${result.type}-${result.id}`}>
                  <Link
                    href={result.url}
                    className="block px-4 py-2 text-sm text-foreground hover:bg-muted"
                    onClick={handleResultClick}
                  >
                    <p className="font-medium">{result.title}</p>
                    <p className="text-xs text-muted-foreground">{result.type}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            {userAvatar && (
                <Image
                    src={userAvatar.imageUrl}
                    width={36}
                    height={36}
                    alt="Avatar"
                    className="overflow-hidden rounded-full"
                    data-ai-hint={userAvatar.imageHint}
                />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
