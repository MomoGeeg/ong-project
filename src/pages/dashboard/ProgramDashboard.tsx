import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { Briefcase, Users, CheckCircle, Clock } from 'lucide-react';

const ProgramDashboard = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="page-header">
          <h1 className="page-title">Tableau de bord programme</h1>
          <p className="page-subtitle">Activités programme et vue d'ensemble de l'équipe</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KPICard
            title="Programmes actifs"
            value="8"
            icon={<Briefcase className="w-6 h-6" />}
            variant="primary"
          />
          <KPICard
            title="Membres d'équipe"
            value="32"
            icon={<Users className="w-6 h-6" />}
            variant="default"
          />
          <KPICard
            title="Tâches terminées"
            value="145"
            icon={<CheckCircle className="w-6 h-6" />}
            variant="success"
          />
          <KPICard
            title="Révisions en attente"
            value="12"
            icon={<Clock className="w-6 h-6" />}
            variant="warning"
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-8 text-center">
          <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            Gestion de programme
          </h3>
          <p className="text-muted-foreground">
            Les fonctionnalités spécifiques au programme et le suivi des projets seront affichés ici.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProgramDashboard;
