import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Users,
  FileText,
  AlertTriangle,
  DollarSign,
  Receipt,
  ClipboardCheck,
  FolderOpen,
  Settings,
  ChevronDown,
  ChevronRight,
  LogOut,
  BarChart3,
  Briefcase,
  MapPin,
  Shield,
  UserCog,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import logoFodde from '@/assets/logo-fodde.png';

interface NavItem {
  title: string;
  href?: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: NavItem[];
}

// Admin navigation - User management, roles, access control
const adminNavigation: NavItem[] = [
  { title: 'Tableau de bord', href: '/dashboard/admin', icon: LayoutDashboard },
  {
    title: 'Administration',
    icon: UserCog,
    children: [
      { title: 'Utilisateurs', href: '/admin/users', icon: Users },
    ],
  },
  { title: 'Paramètres', href: '/settings', icon: Settings },
];

// RAF navigation - HR and Finance focused
const rafNavigation: NavItem[] = [
  { title: 'Tableau de bord', href: '/dashboard/raf', icon: LayoutDashboard },
  {
    title: 'RH',
    icon: Users,
    children: [
      { title: 'Employés', href: '/hr/employees', icon: Users },
      { title: 'Contrats & Avenants', href: '/hr/contracts', icon: FileText },
      { title: 'Alertes RH', href: '/hr/alerts', icon: AlertTriangle },
    ],
  },
  {
    title: 'Finance',
    icon: DollarSign,
    children: [
      { title: 'Dépenses', href: '/finance/expenses', icon: Receipt },
      { title: 'Documents justificatifs', href: '/finance/documents', icon: FileText },
    ],
  },
  { title: 'Audit & Exports', href: '/audit', icon: ClipboardCheck },
  { title: 'Documents', href: '/documents', icon: FolderOpen },
  { title: 'Paramètres', href: '/settings', icon: Settings },
];

const managementNavigation: NavItem[] = [
  { title: 'Tableau de bord exécutif', href: '/dashboard/management', icon: BarChart3 },
  { title: 'Vue d\'équipe', href: '/team', icon: Users },
  { title: 'Rapports', href: '/reports', icon: FileText },
  { title: 'Paramètres', href: '/settings', icon: Settings },
];

// const programNavigation: NavItem[] = [
//   { title: 'Tableau de bord programme', href: '/dashboard/program', icon: Briefcase },
//   { title: 'Projets', href: '/projects', icon: FolderOpen },
//   { title: 'Équipe', href: '/team', icon: Users },
//   { title: 'Documents', href: '/documents', icon: FileText },
// ];
const programNavigation: NavItem[] = [
  { title: 'Tableau de bord programme', href: '/dashboard/program', icon: Briefcase },
  { title: 'Projets', href: '/programme/projects', icon: FolderOpen },
  { title: 'Équipe', href: '/programme/team', icon: Users },
  { title: 'Documents', href: '/documents', icon: FileText },
];
const fieldNavigation: NavItem[] = [
  { title: 'Tableau de bord terrain', href: '/dashboard/field', icon: MapPin },
  { title: 'Activités', href: '/activities', icon: ClipboardCheck },
  { title: 'Rapports', href: '/field-reports', icon: FileText },
];

const auditorNavigation: NavItem[] = [
  { title: 'Tableau de bord audit', href: '/dashboard/auditor', icon: Shield },
  { title: 'Journal d\'audit', href: '/audit-logs', icon: ClipboardCheck },
  { title: 'Documents', href: '/documents', icon: FolderOpen },
  { title: 'Rapports', href: '/audit-reports', icon: FileText },
];

const getNavigationByRole = (role: string): NavItem[] => {
  switch (role) {
    case 'admin':
      return adminNavigation;
    case 'raf':
      return rafNavigation;
    case 'management':
      return managementNavigation;
    case 'program':
      return programNavigation;
    case 'field':
      return fieldNavigation;
    case 'auditor':
      return auditorNavigation;
    default:
      return [];
  }
};

export const AppSidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(['Administration', 'RH', 'Finance']);

  if (!user) return null;

  const navigation = getNavigationByRole(user.role);

  const toggleExpanded = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const isActive = (href?: string) => href && location.pathname === href;
  const isChildActive = (children?: NavItem[]) =>
    children?.some((child) => child.href && location.pathname === child.href);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <aside className="w-64 min-h-screen bg-sidebar flex flex-col">
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-4 border-b border-sidebar-border">
        <img src={logoFodde} alt="Logo FODDE" className="w-10 h-10 object-contain" />
        <div>
          <span className="font-semibold text-sidebar-foreground">ONG FODDE</span>
          <span className="text-xs text-sidebar-muted block">Gestion Institutionnelle</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.title}>
              {item.children ? (
                <div>
                  <button
                    onClick={() => toggleExpanded(item.title)}
                    className={cn(
                      'sidebar-link w-full',
                      isChildActive(item.children) && 'text-sidebar-primary'
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="flex-1 text-left">{item.title}</span>
                    {expandedItems.includes(item.title) ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                  {expandedItems.includes(item.title) && (
                    <ul className="mt-1 ml-4 space-y-1 animate-fade-in">
                      {item.children.map((child) => (
                        <li key={child.title}>
                          <Link
                            to={child.href!}
                            className={cn(
                              'sidebar-link text-sm',
                              isActive(child.href) && 'sidebar-link-active'
                            )}
                          >
                            <child.icon className="w-4 h-4" />
                            <span>{child.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  to={item.href!}
                  className={cn(
                    'sidebar-link',
                    isActive(item.href) && 'sidebar-link-active'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.title}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-sm">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {user.name}
            </p>
            <p className="text-xs text-sidebar-muted truncate">{user.department}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={logout}
          className="w-full justify-start text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Se déconnecter
        </Button>
      </div>
    </aside>
  );
};
