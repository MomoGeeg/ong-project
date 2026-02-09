import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { KPICard } from '@/components/dashboard/KPICard';
import { MapPin, ClipboardList, AlertCircle, CheckCircle } from 'lucide-react';

const FieldDashboard = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        <div className="page-header">
          <h1 className="page-title">Tableau de bord terrain</h1>
          <p className="page-subtitle">Opérations et activités de terrain</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <KPICard
            title="Sites terrain"
            value="6"
            icon={<MapPin className="w-6 h-6" />}
            variant="primary"
          />
          <KPICard
            title="Tâches en attente"
            value="18"
            icon={<ClipboardList className="w-6 h-6" />}
            variant="warning"
          />
          <KPICard
            title="Terminées aujourd'hui"
            value="7"
            icon={<CheckCircle className="w-6 h-6" />}
            variant="success"
          />
          <KPICard
            title="Incidents signalés"
            value="2"
            icon={<AlertCircle className="w-6 h-6" />}
            variant="danger"
          />
        </div>

        <div className="bg-card rounded-lg border border-border p-8 text-center">
          <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            Opérations terrain
          </h3>
          <p className="text-muted-foreground">
            Les activités terrain et outils de reporting seront affichés ici.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FieldDashboard;
