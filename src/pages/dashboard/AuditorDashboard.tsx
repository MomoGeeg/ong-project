import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { Shield, FileSearch, AlertTriangle, CheckSquare } from 'lucide-react';

const AuditorDashboard = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="page-header">
          <h1 className="page-title">Tableau de bord audit</h1>
          <p className="page-subtitle">Accès en lecture seule aux informations d'audit</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KPICard
            title="Documents vérifiés"
            value="234"
            icon={<FileSearch className="w-6 h-6" />}
            variant="primary"
          />
          <KPICard
            title="Taux de conformité"
            value="94%"
            icon={<CheckSquare className="w-6 h-6" />}
            variant="success"
          />
          <KPICard
            title="Éléments en attente"
            value="12"
            icon={<AlertTriangle className="w-6 h-6" />}
            variant="warning"
          />
          <KPICard
            title="Rapports d'audit"
            value="8"
            icon={<Shield className="w-6 h-6" />}
            variant="default"
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-8 text-center">
          <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            Audit & Conformité
          </h3>
          <p className="text-muted-foreground">
            Les journaux d'audit en lecture seule et rapports de conformité seront affichés ici.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AuditorDashboard;
