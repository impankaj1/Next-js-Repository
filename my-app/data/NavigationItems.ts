import userIcon from '@/public/icons/sidebar/all-user-icon.svg';
import dashboardIcon from '@/public/icons/sidebar/dashboard-icon.svg';
import emailCampaignsIcon from '@/public/icons/sidebar/email-campaign-icon.svg';
import eventCategoryIcon from '@/public/icons/sidebar/event-category.svg';
import eventsIcon from '@/public/icons/sidebar/event-icon.svg';
import refundIcon from '@/public/icons/sidebar/refund-icon.svg';
import smsCampaignsIcon from '@/public/icons/sidebar/sms-campaign-icon.svg';
import stubBannersIcon from '@/public/icons/sidebar/stub-banner-icon.svg';
import stubRevenueIcon from '@/public/icons/sidebar/stub-revenue.svg';
import verificationIcon from '@/public/icons/sidebar/verification-icon.svg';
import rolesAndPermissionIcon from '@/public/icons/sidebar/roles-and-permission.svg';
import { Settings, User2 } from 'lucide-react';

// Navigation types
export interface NavigationItem {
  title: string;
  url: string;
  icon?: any;
  items?: NavigationItem[];
  isActive?: boolean;
}

export interface NavigationSection {
  title: string;
  items: NavigationItem[];
}


export const navigationItems = (selectedTab: string): NavigationSection[] => {
  return [
    {
      title: 'Overview',
      items: [
        {
          title: 'Dashboard',
          url: '/dashboard',
          icon: dashboardIcon,
        },
      ],
    },
    {
      title: 'Events Management',
      items: [
        {
          title: 'All Events',
          url: '/events',
          icon: eventsIcon,
        },
        {
          title: 'Event Category',
          url: '/events/category',
          icon: eventCategoryIcon,
        },
        {
          title: 'Event Sub-Category',
          url: '/events/sub-category',
          icon: eventCategoryIcon,
        },
        {
          title: 'Event Interest',
          url: '/events/interest',
          icon: eventCategoryIcon,
        },
      ],
    },
    {
      title: 'User Management',
      items: [
        {
          title: 'All Users',
          url: '/users',
          icon: userIcon,
        },
        {
          title: 'Attendees',
          url: '/users/attendees',
          icon: userIcon,
        },
        {
          title: 'Organizers',
          url: '/users/organizers',
          icon: eventCategoryIcon,
        },
        {
          title: 'Verification',
          url: '/users/verification',
          icon: verificationIcon,
        },
      ],
    },
    {
      title: 'Finance & Payouts',
      items: [
        {
          title: 'Stub Revenue',
          url: '/finance/revenue',
          icon: stubRevenueIcon,
        },
        {
          title: 'Taxes & Fee ',
          url: '/finance/taxes-fees',
          icon: stubRevenueIcon,
        },
        {
          title: 'Payout Settings',
          url: '/finance/payout-settings',
          icon: stubRevenueIcon,
        },
        {
          title: 'Refund History',
          url: '/finance/refund-history',
          icon: refundIcon,
        },
      ],
    },
    {
      title: 'Marketing',
      items: [
        {
          title: 'Stub Banners',
          url: '/marketing/stub-banners',
          icon: stubBannersIcon,
        },
        {
          title: 'Email Campaigns',
          url: '/marketing/email-campaigns',
          icon: emailCampaignsIcon,
        },
        {
          title: 'SMS Campaigns',
          url: '/marketing/sms-campaigns',
          icon: smsCampaignsIcon,
        },
        {
          title: 'Promo Codes',
          url: '/marketing/promo-codes',
          icon: stubRevenueIcon,
        },
      ],
    },
    {
      title: 'Support & Helpdesk',
      items: [
        {
          title: 'Support Tickets',
          url: '/support/tickets',
          icon: stubRevenueIcon,
        },
        {
          title: 'Manage Articles',
          url: '/support/articles',
          icon: stubRevenueIcon,
        },
        {
          title: 'Manage FAQs',
          url: '/support/faqs',
          icon: stubRevenueIcon,
        },
      ],
    },
    {
      title: 'Terms & Policies',
      items: [
        {
          title: 'Platform policies',
          url: '/platform-policies',
          icon: stubRevenueIcon,
        },
      ],
    },
    {
      title: 'Roles & Permissions',
      items: [
        {
          title: 'Roles & Permissions',
          url: '/roles',
          icon: rolesAndPermissionIcon,
        },
      ],
    },
  ];
};

export const bottomNavigationItems = [
  {
    title: 'Settings',
    url: '/settings',
    icon: Settings,
  },
];

