import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { useEmployees } from '@/hooks/useEmployees';
import { useContracts } from '@/hooks/useContracts';
import { useMemo } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Activity {
  id: string;
  type: 'expense' | 'contract' | 'employee' | 'document';
  action: string;
  subject: string;
  user: string;
  status: 'completed' | 'pending' | 'rejected';
  timestamp: string;
  date: Date;
}

const statusStyles = {
  completed: 'status-active',
  pending: 'status-warning',
  rejected: 'status-danger',
};

const statusLabels = {
  completed: 'Terminé',
  pending: 'En attente',
  rejected: 'Rejeté',
};

const typeLabels = {
  expense: 'Dépense',
  contract: 'Contrat',
  employee: 'RH',
  document: 'Document',
};

export const RecentActivityTable = () => {
  const { data: employees = [], isLoading: isLoadingEmployees } = useEmployees();
  const { data: contracts = [], isLoading: isLoadingContracts } = useContracts();

  const activities = useMemo(() => {
    const activityList: Activity[] = [];
    const now = new Date();

    // Generate activities from employees
    employees.forEach((emp) => {
      const createdAt = new Date(emp.created_at);
      const updatedAt = new Date(emp.updated_at);
      
      // Employee creation activity
      activityList.push({
        id: `emp-create-${emp.id}`,
        type: 'employee',
        action: 'Employé ajouté',
        subject: `${emp.name} - ${emp.department}`,
        user: 'Système',
        status: 'completed',
        timestamp: formatDistanceToNow(createdAt, { addSuffix: true, locale: fr }),
        date: createdAt,
      });

      // If updated after creation
      if (updatedAt.getTime() > createdAt.getTime() + 60000) {
        activityList.push({
          id: `emp-update-${emp.id}`,
          type: 'employee',
          action: 'Profil mis à jour',
          subject: `${emp.name}`,
          user: 'Système',
          status: 'completed',
          timestamp: formatDistanceToNow(updatedAt, { addSuffix: true, locale: fr }),
          date: updatedAt,
        });
      }
    });

    // Generate activities from contracts
    contracts.forEach((contract) => {
      const createdAt = new Date(contract.created_at);
      const employeeName = contract.employees?.name || 'Employé';
      
      // Contract creation activity
      activityList.push({
        id: `contract-create-${contract.id}`,
        type: 'contract',
        action: 'Contrat créé',
        subject: `${employeeName} - ${contract.contract_type}`,
        user: 'Système',
        status: 'completed',
        timestamp: formatDistanceToNow(createdAt, { addSuffix: true, locale: fr }),
        date: createdAt,
      });

      // Check if contract is expiring soon (warning)
      if (contract.end_date) {
        const endDate = new Date(contract.end_date);
        const diffDays = (endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
        
        if (diffDays > 0 && diffDays <= 30) {
          activityList.push({
            id: `contract-expiring-${contract.id}`,
            type: 'contract',
            action: 'Contrat expire bientôt',
            subject: `${employeeName} - expire le ${new Date(contract.end_date).toLocaleDateString('fr-FR')}`,
            user: 'Alerte auto',
            status: 'pending',
            timestamp: 'Action requise',
            date: now,
          });
        }
      }
    });

    // Sort by date (most recent first) and take top 10
    return activityList
      .sort((a, b) => b.date.getTime() - a.date.getTime())
      .slice(0, 10);
  }, [employees, contracts]);

  const isLoading = isLoadingEmployees || isLoadingContracts;

  if (isLoading) {
    return (
      <div className="bg-card rounded-lg border border-border">
        <div className="p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Activité récente</h3>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Activité récente</h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow className="data-table-header">
            <TableHead>Type</TableHead>
            <TableHead>Activité</TableHead>
            <TableHead>Par</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead className="text-right">Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {activities.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                Aucune activité récente
              </TableCell>
            </TableRow>
          ) : (
            activities.map((activity) => (
              <TableRow key={activity.id} className="hover:bg-muted/50">
                <TableCell>
                  <Badge variant="outline" className="text-xs font-normal">
                    {typeLabels[activity.type]}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.subject}</p>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{activity.user}</TableCell>
                <TableCell>
                  <span className={cn('status-badge', statusStyles[activity.status])}>
                    {statusLabels[activity.status]}
                  </span>
                </TableCell>
                <TableCell className="text-right text-sm text-muted-foreground">
                  {activity.timestamp}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <div className="p-3 border-t border-border">
        <Link to="/hr/employees" className="text-sm text-primary hover:underline w-full text-center block">
          Voir toute l'activité
        </Link>
      </div>
    </div>
  );
};
