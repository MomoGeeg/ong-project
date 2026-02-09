import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { AlertsPanel } from '@/components/dashboard/AlertsPanel';
import { RecentActivityTable } from '@/components/dashboard/RecentActivityTable';
import { FinanceChart } from '@/components/dashboard/FinanceChart';
import { Button } from '@/components/ui/button';
import {
  Users,
  FileText,
  Receipt,
  AlertTriangle,
  Plus,
  Download,
  UserPlus,
  FileUp,
  Loader2,
} from 'lucide-react';
import { useEmployees } from '@/hooks/useEmployees';
import { useContracts } from '@/hooks/useContracts';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';

const RAFDashboard = () => {
  const { data: employees = [], isLoading: isLoadingEmployees } = useEmployees();
  const { data: contracts = [], isLoading: isLoadingContracts } = useContracts();

  const stats = useMemo(() => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // New employees this month
    const newEmployeesThisMonth = employees.filter((emp) => {
      const hireDate = new Date(emp.hire_date);
      return hireDate >= thirtyDaysAgo;
    }).length;

    // Contracts expiring in 30 days
    const expiringContracts = contracts.filter((contract) => {
      if (!contract.end_date) return false;
      const endDate = new Date(contract.end_date);
      const diffDays = (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      return diffDays > 0 && diffDays <= 30;
    }).length;

    // Expired contracts
    const expiredContracts = contracts.filter((contract) => {
      if (!contract.end_date) return false;
      const endDate = new Date(contract.end_date);
      return endDate < now;
    }).length;

    // Active alerts count (expiring + expired)
    const activeAlerts = expiringContracts + expiredContracts;

    return {
      totalEmployees: employees.length,
      newEmployeesThisMonth,
      expiringContracts,
      activeAlerts,
    };
  }, [employees, contracts]);

  const isLoading = isLoadingEmployees || isLoadingContracts;

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        {/* Page Header */}
        <div className="page-header flex items-center justify-between">
          <div>
            <h1 className="page-title">Tableau de bord RAF</h1>
            <p className="page-subtitle">
              Vue d'ensemble Administration, Finance & Ressources Humaines
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Exporter le rapport
            </Button>
            <Button size="sm" asChild>
              <Link to="/hr/employees">
                <Plus className="w-4 h-4 mr-2" />
                Action rapide
              </Link>
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KPICard
            title="Total employés"
            value={stats.totalEmployees.toString()}
            subtitle={`${stats.newEmployeesThisMonth} nouveau${stats.newEmployeesThisMonth > 1 ? 'x' : ''} ce mois`}
            icon={<Users className="w-6 h-6" />}
            trend={stats.newEmployeesThisMonth > 0 ? { value: stats.newEmployeesThisMonth, isPositive: true } : undefined}
            variant="primary"
          />
          <KPICard
            title="Contrats expirant"
            value={stats.expiringContracts.toString()}
            subtitle="Dans les 30 jours"
            icon={<FileText className="w-6 h-6" />}
            variant={stats.expiringContracts > 0 ? 'warning' : 'default'}
          />
          <KPICard
            title="Total contrats"
            value={contracts.length.toString()}
            subtitle="Contrats actifs"
            icon={<Receipt className="w-6 h-6" />}
            variant="default"
          />
          <KPICard
            title="Alertes actives"
            value={stats.activeAlerts.toString()}
            subtitle="Nécessitent attention"
            icon={<AlertTriangle className="w-6 h-6" />}
            variant={stats.activeAlerts > 0 ? 'warning' : 'default'}
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
            <Link to="/hr/employees">
              <UserPlus className="w-5 h-5 text-primary" />
              <span className="text-sm">Ajouter employé</span>
            </Link>
          </Button>
          <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
            <Link to="/hr/contracts">
              <FileText className="w-5 h-5 text-primary" />
              <span className="text-sm">Nouveau contrat</span>
            </Link>
          </Button>
          <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
            <Link to="/finance/expenses">
              <Receipt className="w-5 h-5 text-primary" />
              <span className="text-sm">Soumettre dépense</span>
            </Link>
          </Button>
          <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
            <Link to="/documents">
              <FileUp className="w-5 h-5 text-primary" />
              <span className="text-sm">Télécharger document</span>
            </Link>
          </Button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Finance Chart */}
          <div className="lg:col-span-2">
            <FinanceChart />
          </div>

          {/* Alerts Panel */}
          <div>
            <AlertsPanel />
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6">
          <RecentActivityTable />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RAFDashboard;
