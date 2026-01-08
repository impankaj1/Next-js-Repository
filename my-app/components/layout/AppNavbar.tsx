'use client';
import logo from '@/public/logo.svg';
import profile from '@/public/profile.png';
import {
  Bell,
  Calendar,
  CreditCard,
  FilePen,
  HelpCircle,
  Home,
  IdCard,
  Lock,
  LogOut,
  Menu,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Tag,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/components/context/auth-context';
import { redirect } from 'next/navigation';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTab, setSelectedTab] = React.useState('Dashboard');
  const { logout } = useAuth();

  const sidebarLinks = [
    { href: '/dashboard', icon: Home, label: 'Dashboard' },
    { href: '/events', icon: Calendar, label: 'Events' },
    { href: '/sales-report', icon: FilePen, label: 'Sales & Reports' },
    { href: '/marketing/stub-ads', icon: Tag, label: 'Marketing' },
    { href: '/payout', icon: CreditCard, label: 'Payouts' },
    { href: '/refund-request', icon: Lock, label: 'Refund Request' },
    { href: '/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/support', icon: HelpCircle, label: 'Help & Support' },
    { href: '/attendees', icon: IdCard, label: 'Attendees' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    redirect('/');
  };

  return (
    <>
      <nav className='fixed top-0 left-0 right-0 h-16 bg-white shadow-sm z-50'>
        <div className='flex items-center justify-between max-w-full mx-auto px-4 h-full'>
          <div className='flex items-center space-x-3'>
            <Image height={41} width={200} alt='logo' src={logo} />
          </div>
          <div>
            <div className='flex items-center justify-between gap-4'>
              <div className='flex items-center justify-between gap-4'>
                {/* Hamburger for mobile */}
                <button
                  className='md:hidden block'
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  aria-label='Open sidebar'
                >
                  <Menu className='h-7 w-7 text-primary-100' />
                </button>

                <div className='items-center gap-4 hidden md:flex md:flex-row'>
                  <Search className='text-primary-100 h-6 w-6' />
                  <Bell className='text-primary-100 h-6 w-6' />
                </div>

                <Avatar>
                  <DropdownMenu>
                    <DropdownMenuTrigger>
                      <AvatarImage
                        src={profile.src}
                        className=' border-secondary border-2 rounded-full'
                      ></AvatarImage>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className='mr-10 justify-between items-center space-y-6'>
                      <DropdownMenuLabel className='pr-10'>
                        <Link
                          href='/attendee'
                          className='block text-primary-100 font-light font-dm-sans px-2 py-1 w-full hover:bg-sidebar-accent rounded'
                        >
                          Switch to attendee
                        </Link>
                      </DropdownMenuLabel>
                      <DropdownMenuLabel className='pr-10'>
                        <Link
                          href='/messages'
                          className='block text-primary-100 font-light font-dm-sans px-2 py-1 w-full hover:bg-sidebar-accent rounded'
                        >
                          Message (1)
                        </Link>
                      </DropdownMenuLabel>
                      <DropdownMenuLabel className='pr-10'>
                        <Link
                          href='/settings'
                          className='block text-primary-100 font-light font-dm-sans px-2 py-1 w-full hover:bg-sidebar-accent rounded'
                        >
                          Organizer Settings
                        </Link>
                      </DropdownMenuLabel>
                      <DropdownMenuLabel className='flex gap-2 text-primary font-light font-dm-sans pr-10'>
                        <div
                          onClick={handleLogout}
                          className='flex items-center gap-2 px-2 py-2 w-full hover:bg-sidebar-accent rounded-lg'
                        >
                          <LogOut className='text-primary h-6 w-6' />
                          Log out
                        </div>
                      </DropdownMenuLabel>

                      <DropdownMenuSeparator />

                      <DropdownMenuLabel className='text-primary-100 font-extrabold font-dm-sans'>
                        Other Profiles
                      </DropdownMenuLabel>
                      <div className='flex flex-col space-y-2'>
                        <DropdownMenuLabel className='pr-10'>
                          <Link
                            href='/profile/stubguys'
                            className='flex gap-2 text-black font-light font-dm-sans items-center px-2 py-1 w-full hover:bg-sidebar-accent rounded'
                          >
                            <button className='bg-primary rounded-full h-6 w-6 text-white'>
                              S
                            </button>
                            StubGuys
                          </Link>
                        </DropdownMenuLabel>
                        <DropdownMenuLabel className='pr-10'>
                          <Link
                            href='/profile/d3events'
                            className='flex gap-2 text-black font-light font-dm-sans items-center px-2 py-1 w-full hover:bg-sidebar-accent rounded'
                          >
                            <button className='bg-[#C73F47] rounded-full h-6 w-6 text-white'>
                              D
                            </button>
                            D3 Events
                          </Link>
                        </DropdownMenuLabel>
                        <DropdownMenuLabel className='pr-10'>
                          <Link
                            href='/profile/create'
                            className='flex gap-2 text-primary font-light font-dm-sans items-center px-2 py-1 w-full hover:bg-sidebar-accent rounded'
                          >
                            <Plus className='text-primary h-6 w-6' />
                            Create New
                          </Link>
                        </DropdownMenuLabel>
                      </div>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      </nav>
      {sidebarOpen && (
        <>
          {/* Overlay */}
          <div
            className='fixed inset-0 bg-opacity-50 z-40'
            onClick={() => setSidebarOpen(false)}
          />
          <div className='fixed top-16 left-0 w-full h-[75vh] bg-white shadow-lg z-40 p-4 overflow-y-auto rounded-b-lg'>
            <div className='grid grid-cols-2 gap-6 space-y-4 p-6 m-2'>
              {sidebarLinks.map(({ href, icon: Icon, label }) => (
                <Link
                  href={href}
                  key={label}
                  onClick={() => {
                    setSelectedTab(label);
                    setSidebarOpen(false);
                  }}
                  className={`flex flex-col items-center gap-4 rounded-lg p-2
                ${selectedTab === label ? 'bg-secondary' : 'text-primary-100'}
                hover:bg-gray-200 transition-colors duration-150`}
                >
                  <Icon className='h-4 w-4' />
                  <span className='text-sm text-center'>{label}</span>
                </Link>
              ))}
            </div>
          </div>
          {/* End of sidebar */}
        </>
      )}
    </>
  );
};

export default Navbar;
