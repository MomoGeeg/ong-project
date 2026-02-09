import { AlertTriangle, Clock, FileWarning, UserX, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEmployees } from '@/hooks/useEmployees';
import { useContracts } from '@/hooks/useContracts';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info';
  title: string;
  description: string;
  timestamp: string;
  icon: React.ReactNode;
}

const typeStyles = {
  danger: {
    container: 'border-l-destructive bg-destructive/5',
    icon: 'text-destructive',
  },
  warning: {
    container: 'border-l-warning bg-warning/5',
    icon: 'text-warning',
  },
  info: {
    container: 'border-l-info bg-info/5',
    icon: 'text-info',
  },
};

export const AlertsPanel = () => {
  const { data: employees = [], isLoading: isLoadingEmployees } = useEmployees();
  const { data: contracts = [], isLoading: isLoadingContracts } = useContracts();

  const alerts = useMemo(() => {
    const alertsList: Alert[] = [];
    const now = new Date();

    // Check for expiring contracts (within 30 days)
    const expiringContracts = contracts.filter((contract) => {
      if (!contract.end_date) return false;
      const endDate = new Date(contract.end_date);
      const diffDays = (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      return diffDays > 0 && diffDays <= 30;
    });

    if (expiringContracts.length > 0) {
      alertsList.push({
        id: 'expiring-contracts',
        type: 'danger',
        title: `${expiringContracts.length} contrat${expiringContracts.length > 1 ? 's' : ''} expire${expiringContracts.length > 1 ? 'nt' : ''} bientôt`,
        description: 'Vérifier et renouveler les contrats avant expiration',
        timestamp: 'À traiter rapidement',
        icon: <Clock className="w-4 h-4" />,
      });
    }

    // Check for expired contracts
    const expiredContracts = contracts.filter((contract) => {
      if (!contract.end_date) return false;
      const endDate = new Date(contract.end_date);
      return endDate < now;
    });

    if (expiredContracts.length > 0) {
      alertsList.push({
        id: 'expired-contracts',
        type: 'danger',
        title: `${expiredContracts.length} contrat${expiredContracts.length > 1 ? 's' : ''} expiré${expiredContracts.length > 1 ? 's' : ''}`,
        description: 'Ces contrats nécessitent une action immédiate',
        timestamp: 'Action requise',
        icon: <FileWarning className="w-4 h-4" />,
      });
    }

    // Check for employees on leave
    const onLeaveEmployees = employees.filter((emp) => emp.status === 'on-leave');
    if (onLeaveEmployees.length > 0) {
      alertsList.push({
        id: 'on-leave',
        type: 'warning',
        title: `${onLeaveEmployees.length} employé${onLeaveEmployees.length > 1 ? 's' : ''} en congé`,
        description: 'Suivi des absences en cours',
        timestamp: 'Information',
        icon: <UserX className="w-4 h-4" />,
      });
    }

    // Check for contracts expiring in 90 days
    const contractsExpiring90 = contracts.filter((contract) => {
      if (!contract.end_date) return false;
      const endDate = new Date(contract.end_date);
      const diffDays = (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      return diffDays > 30 && diffDays <= 90;
    });

    if (contractsExpiring90.length > 0) {
      alertsList.push({
        id: 'contracts-90',
        type: 'info',
        title: `${contractsExpiring90.length} contrat${contractsExpiring90.length > 1 ? 's' : ''} à renouveler`,
        description: 'Contrats expirant dans les 90 jours',
        timestamp: 'Planification',
        icon: <AlertTriangle className="w-4 h-4" />,
      });
    }

    // If no alerts, show a positive message
    if (alertsList.length === 0) {
      alertsList.push({
        id: 'no-alerts',
        type: 'info',
        title: 'Aucune alerte active',
        description: 'Tous les indicateurs sont au vert',
        timestamp: 'Maintenant',
        icon: <AlertTriangle className="w-4 h-4" />,
      });
    }

    return alertsList;
  }, [employees, contracts]);

  const isLoading = isLoadingEmployees || isLoadingContracts;

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning" />
            Alertes actives
          </h3>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-warning" />
          Alertes actives
        </h3>
        <span className="text-xs text-muted-foreground">{alerts.length} alerte{alerts.length > 1 ? 's' : ''}</span>
      </div>
      <div className="divide-y divide-border">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={cn(
              'p-4 border-l-4 transition-colors hover:bg-muted/50',
              typeStyles[alert.type].container
            )}
          >
            <div className="flex items-start gap-3">
              <div className={cn('mt-0.5', typeStyles[alert.type].icon)}>
                {alert.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">{alert.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {alert.description}
                </p>
                <p className="text-xs text-muted-foreground mt-2">{alert.timestamp}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-border">
        <Link to="/hr/alerts" className="text-sm text-primary hover:underline w-full text-center block">
          Voir toutes les alertes
        </Link>
      </div>
    </div>
  );
};
