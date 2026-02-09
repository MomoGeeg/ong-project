import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { BarChart3, Users, TrendingUp, Globe } from 'lucide-react';

const ManagementDashboard = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="page-header">
          <h1 className="page-title">Tableau de bord exécutif</h1>
          <p className="page-subtitle">Vue d'ensemble de haut niveau de l'organisation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KPICard
            title="Total personnel"
            value="156"
            icon={<Users className="w-6 h-6" />}
            trend={{ value: 5, isPositive: true }}
            variant="primary"
          />
          <KPICard
            title="Projets actifs"
            value="24"
            icon={<BarChart3 className="w-6 h-6" />}
            variant="success"
          />
          <KPICard
            title="Utilisation budget"
            value="78%"
            icon={<TrendingUp className="w-6 h-6" />}
            variant="default"
          />
          <KPICard
            title="Pays d'opération"
            value="12"
            icon={<Globe className="w-6 h-6" />}
            variant="default"
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-8 text-center">
          <BarChart3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            Rapports & Analyses exécutifs
          </h3>
          <p className="text-muted-foreground">
            Les fonctionnalités et rapports exécutifs additionnels seront affichés ici.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ManagementDashboard;
