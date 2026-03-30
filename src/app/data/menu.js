import {
  LayoutDashboard,
  Users,
  UserPlus,
  ClipboardCheck,
  CalendarDays,
  CalendarRange,
  Package,
  DollarSignIcon
} from "lucide-react";

export const sidebarMenu = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Employees",
    href: "/employees",
    icon: Users,
  },
 
  {
    label: "Leave Approvals",
    href: "/leaveapprovals",
    icon: ClipboardCheck,
  },
  {
    label: "Calander Overview",
    href: "/calander",
    icon: CalendarDays,
  },
  {
    label: "Holiday Management",
    href: "/holidaymanagement",
    icon: CalendarRange,
  },
  {
    label: "Assets Management",
    href: "/assetsmanagement",
    icon: Package,
  },
   {
    label: "Payslips Management",
    href: "/payslipmanagement",
    icon:DollarSignIcon ,
  },
];