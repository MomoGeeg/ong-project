import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertTriangle,
  Clock,
  FileWarning,
  UserX,
  CheckCircle,
  Calendar,
  FileText,
  Shield,
  Bell,
  BellOff,
  Filter,
  Loader2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEmployees } from '@/hooks/useEmployees';
import { useContracts } from '@/hooks/useContracts';

interface Alert {
  id: string;
  type: 'contract' | 'document' | 'compliance' | 'onboarding' | 'certification';
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  employee?: string;
  dueDate?: string;
  createdAt: string;
  isRead: boolean;
  isResolved: boolean;
}

const severityStyles = {
  critical: {
    bg: 'bg-destructive/10 border-destructive/30',
    icon: 'text-destructive',
    badge: 'bg-destructive text-destructive-foreground',
  },
  warning: {
    bg: 'bg-warning/10 border-warning/30',
    icon: 'text-warning',
    badge: 'bg-warning text-warning-foreground',
  },
  info: {
    bg: 'bg-info/10 border-info/30',
    icon: 'text-info',
    badge: 'bg-info text-info-foreground',
  },
};

const typeIcons = {
  contract: FileText,
  document: FileWarning,
  compliance: Shield,
  onboarding: UserX,
  certification: CheckCircle,
};

const typeLabels = {
  contract: 'Contrat',
  document: 'Document',
  compliance: 'Conformité',
  onboarding: 'Intégration',
  certification: 'Certification',
};

const HRAlerts = () => {
  const [severityFilter, setSeverityFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');

  const { data: employees = [], isLoading: isLoadingEmployees } = useEmployees();
  const { data: contracts = [], isLoading: isLoadingContracts } = useContracts();

  const alerts = useMemo(() => {
    const alertsList: Alert[] = [];
    const now = new Date();

    // Generate alerts from contracts
    contracts.forEach((contract) => {
      if (!contract.end_date) return;

      const endDate = new Date(contract.end_date);
      const diffDays = (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
      const employeeName = contract.employees?.name || 'Employé inconnu';

      // Expired contracts (critical)
      if (diffDays < 0) {
        alertsList.push({
          id: `expired-${contract.id}`,
          type: 'contract',
          severity: 'critical',
          title: 'Contrat expiré',
          description: `Le contrat de ${employeeName} a expiré le ${endDate.toLocaleDateString('fr-FR')}`,
          employee: employeeName,
          dueDate: contract.end_date,
          createdAt: contract.updated_at,
          isRead: false,
          isResolved: false,
        });
      }
      // Contracts expiring in 30 days (warning)
      else if (diffDays <= 30) {
        alertsList.push({
          id: `expiring-30-${contract.id}`,
          type: 'contract',
          severity: 'warning',
          title: 'Contrat expire dans 30 jours',
          description: `Le contrat de ${employeeName} expire le ${endDate.toLocaleDateString('fr-FR')}`,
          employee: employeeName,
          dueDate: contract.end_date,
          createdAt: contract.updated_at,
          isRead: false,
          isResolved: false,
        });
      }
      // Contracts expiring in 90 days (info)
      else if (diffDays <= 90) {
        alertsList.push({
          id: `expiring-90-${contract.id}`,
          type: 'contract',
          severity: 'info',
          title: 'Contrat à renouveler',
          description: `Le contrat de ${employeeName} expire le ${endDate.toLocaleDateString('fr-FR')}`,
          employee: employeeName,
          dueDate: contract.end_date,
          createdAt: contract.updated_at,
          isRead: true,
          isResolved: false,
        });
      }
    });

    // Generate alerts from employees status
    employees.forEach((emp) => {
      // Employees on leave
      if (emp.status === 'on-leave') {
        alertsList.push({
          id: `on-leave-${emp.id}`,
          type: 'compliance',
          severity: 'info',
          title: 'Employé en congé',
          description: `${emp.name} est actuellement en congé`,
          employee: emp.name,
          createdAt: emp.updated_at,
          isRead: true,
          isResolved: false,
        });
      }

      // Terminated employees
      if (emp.status === 'terminated') {
        alertsList.push({
          id: `terminated-${emp.id}`,
          type: 'onboarding',
          severity: 'warning',
          title: 'Employé terminé',
          description: `${emp.name} n'est plus actif dans l'organisation`,
          employee: emp.name,
          createdAt: emp.updated_at,
          isRead: true,
          isResolved: false,
        });
      }
    });

    // Sort by severity (critical first) then by date
    return alertsList.sort((a, b) => {
      const severityOrder = { critical: 0, warning: 1, info: 2 };
      if (severityOrder[a.severity] !== severityOrder[b.severity]) {
        return severityOrder[a.severity] - severityOrder[b.severity];
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [employees, contracts]);

  const activeAlerts = alerts.filter((a) => !a.isResolved);
  const criticalCount = activeAlerts.filter((a) => a.severity === 'critical').length;
  const warningCount = activeAlerts.filter((a) => a.severity === 'warning').length;
  const unreadCount = activeAlerts.filter((a) => !a.isRead).length;

  const filteredAlerts = activeAlerts.filter((alert) => {
    const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter;
    const matchesType = typeFilter === 'all' || alert.type === typeFilter;
    return matchesSeverity && matchesType;
  });

  const isLoading = isLoadingEmployees || isLoadingContracts;

  const AlertCard = ({ alert }: { alert: Alert }) => {
    const Icon = typeIcons[alert.type];
    const styles = severityStyles[alert.severity];

    return (
      <div
        className={cn(
          'p-4 rounded-lg border transition-all hover:shadow-md',
          styles.bg,
          !alert.isRead && 'ring-2 ring-primary/20'
        )}
      >
        <div className="flex items-start gap-4">
          <div className={cn('mt-0.5', styles.icon)}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-medium text-sm">{alert.title}</h4>
              {!alert.isRead && (
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              )}
            </div>
            <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <Badge variant="outline" className="font-normal">
                {typeLabels[alert.type]}
              </Badge>
              {alert.employee && (
                <span className="text-muted-foreground">• {alert.employee}</span>
              )}
              {alert.dueDate && (
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="w-3 h-3" />
                  {new Date(alert.dueDate).toLocaleDateString('fr-FR')}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge className={styles.badge}>
              {alert.severity === 'critical' && 'Critique'}
              {alert.severity === 'warning' && 'Attention'}
              {alert.severity === 'info' && 'Info'}
            </Badge>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-border/50">
          <Button variant="ghost" size="sm">
            <BellOff className="w-4 h-4 mr-1" />
            Ignorer
          </Button>
          <Button size="sm">
            <CheckCircle className="w-4 h-4 mr-1" />
            Résoudre
          </Button>
        </div>
      </div>
    );
  };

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
            <h1 className="page-title">Alertes RH</h1>
            <p className="page-subtitle">Gérer les alertes de conformité et les rappels</p>
          </div>
          <Button variant="outline" size="sm">
            <Bell className="w-4 h-4 mr-2" />
            Paramètres des alertes
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Non lues</p>
                  <p className="text-2xl font-semibold">{unreadCount}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-destructive/30 bg-destructive/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Critiques</p>
                  <p className="text-2xl font-semibold">{criticalCount}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-warning/30 bg-warning/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avertissements</p>
                  <p className="text-2xl font-semibold">{warningCount}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-success/30 bg-success/5">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total alertes</p>
                  <p className="text-2xl font-semibold">{activeAlerts.length}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="active" className="space-y-4">
          <div className="flex items-center justify-between">
            <TabsList>
              <TabsTrigger value="active">
                Actives
                <Badge className="ml-2" variant="secondary">
                  {activeAlerts.length}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="all">Toutes</TabsTrigger>
            </TabsList>

            <div className="flex gap-2">
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-[150px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Sévérité" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes</SelectItem>
                  <SelectItem value="critical">Critiques</SelectItem>
                  <SelectItem value="warning">Avertissements</SelectItem>
                  <SelectItem value="info">Informations</SelectItem>
                </SelectContent>
              </Select>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous types</SelectItem>
                  <SelectItem value="contract">Contrats</SelectItem>
                  <SelectItem value="document">Documents</SelectItem>
                  <SelectItem value="compliance">Conformité</SelectItem>
                  <SelectItem value="certification">Certifications</SelectItem>
                  <SelectItem value="onboarding">Intégration</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <TabsContent value="active" className="space-y-4">
            {filteredAlerts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
                  <h3 className="font-medium text-lg mb-2">Aucune alerte</h3>
                  <p className="text-muted-foreground">
                    Toutes les alertes ont été traitées ou ne correspondent pas aux filtres.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {filteredAlerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="all" className="space-y-4">
            {alerts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <CheckCircle className="w-12 h-12 text-success mx-auto mb-4" />
                  <h3 className="font-medium text-lg mb-2">Aucune alerte</h3>
                  <p className="text-muted-foreground">
                    Aucune alerte générée à partir des données.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {alerts.map((alert) => (
                  <AlertCard key={alert.id} alert={alert} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default HRAlerts;
