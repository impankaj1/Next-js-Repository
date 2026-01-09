import {
  Banknote,
  Bell,
  Car,
  FileText,
  HandFist,
  LayoutDashboard,
  PartyPopper,
  Settings,
  ShoppingCart,
  SquareChartGantt,
  Users2,
} from "lucide-react";

// Navigation types
export interface NavigationItem {
  title: string;
  url: string;
  icon?: any;
  items?: NavigationItem[];
  isActive?: boolean;
}

export interface NavigationSection {
  title?: string;
  items: NavigationItem[];
}

export const navigationItems = (selectedTab: string): NavigationSection[] => {
  return [
    {
      items: [
        {
          title: "Dashboard",
          url: "/dashboard",
          icon: LayoutDashboard,
        },
      ],
    },
    {
      title: "Catalog",
      items: [
        {
          title: "Products",
          url: "/catalog/products",
          icon: SquareChartGantt,
        },
        {
          title: "Users",
          url: "/catalog/users",
          icon: Users2,
        },
        {
          title: "Orders",
          url: "/catalog/orders",
          icon: ShoppingCart,
        },
      ],
    },
    {
      title: "Operations",
      items: [
        {
          title: "Logistics",
          url: "/operations/logistics",
          icon: Car,
        },
        {
          title: "Payments",
          url: "/operations/payments",
          icon: Banknote,
        },
        {
          title: "Promotions",
          url: "/operations/promotions",
          icon: PartyPopper,
        },
      ],
    },
    {
      title: "Customer Care",
      items: [
        {
          title: "Support",
          url: "/customer-care/support",
          icon: HandFist,
        },
        {
          title: "Notifications",
          url: "/customer-care/notifications",
          icon: Bell,
        },
      ],
    },
    {
      title: "Management",
      items: [
        {
          title: "Contents",
          icon: FileText,
          url: "/management/contents",
        },
        {
          title: "Settings",
          url: "/management/settings",
          icon: Settings,
        },
      ],
    },
  ];
};

export const bottomNavigationItems = [
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];
