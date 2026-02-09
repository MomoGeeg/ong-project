import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Eye,
  MoreHorizontal,
  CheckCircle,
  XCircle,
  Clock,
  Pencil,
  Trash2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Expense, useUpdateExpenseStatus, useDeleteExpense } from '@/hooks/useExpenses';
import { EditExpenseDialog } from '@/components/finance/EditExpenseDialog';

const statusStyles = {
  pending: { class: 'status-warning', icon: Clock, label: 'En attente' },
  approved: { class: 'status-active', icon: CheckCircle, label: 'Approuvé' },
  rejected: { class: 'status-danger', icon: XCircle, label: 'Rejeté' },
} as const;

interface ExpensesTableProps {
  expenses: Expense[];
  total: number;
}

export const ExpensesTable = ({ expenses, total }: ExpensesTableProps) => {
  const updateStatus = useUpdateExpenseStatus();
  const deleteExpense = useDeleteExpense();
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [deletingExpense, setDeletingExpense] = useState<Expense | null>(null);

  return (
    <>
      <div className="bg-card rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow className="data-table-header">
              <TableHead>Description</TableHead>
              <TableHead>Catégorie</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Montant</TableHead>
              <TableHead>Reçu</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  Aucune dépense trouvée
                </TableCell>
              </TableRow>
            ) : (
              expenses.map((expense) => {
                const status = statusStyles[expense.status as keyof typeof statusStyles] || statusStyles.pending;
                const StatusIcon = status.icon;
                return (
                  <TableRow key={expense.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">{expense.description}</p>
                        {expense.project && (
                          <p className="text-xs text-muted-foreground">{expense.project}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">{expense.category}</Badge>
                    </TableCell>
                    <TableCell className="text-sm">
                      {new Date(expense.submitted_date).toLocaleDateString('fr-FR')}
                    </TableCell>
                    <TableCell className="font-medium">
                      {expense.amount.toLocaleString('fr-FR')} {expense.currency}
                    </TableCell>
                    <TableCell>
                      {expense.has_receipt ? (
                        <CheckCircle className="w-4 h-4 text-success" />
                      ) : (
                        <XCircle className="w-4 h-4 text-destructive" />
                      )}
                    </TableCell>
                    <TableCell>
                      <span className={cn('status-badge flex items-center gap-1', status.class)}>
                        <StatusIcon className="w-3 h-3" />
                        {status.label}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="w-4 h-4 mr-2" />
                            Voir les détails
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => setEditingExpense(expense)}>
                            <Pencil className="w-4 h-4 mr-2" />
                            Modifier
                          </DropdownMenuItem>
                          {expense.status === 'pending' && (
                            <>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-success"
                                onClick={() => updateStatus.mutate({ id: expense.id, status: 'approved' })}
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Approuver
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                className="text-destructive"
                                onClick={() => updateStatus.mutate({ id: expense.id, status: 'rejected' })}
                              >
                                <XCircle className="w-4 h-4 mr-2" />
                                Rejeter
                              </DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => setDeletingExpense(expense)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
        <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
          <span>Affichage de {expenses.length} sur {total} dépenses</span>
        </div>
      </div>

      {editingExpense && (
        <EditExpenseDialog
          expense={editingExpense}
          open={!!editingExpense}
          onOpenChange={(open) => { if (!open) setEditingExpense(null); }}
        />
      )}

      <AlertDialog open={!!deletingExpense} onOpenChange={(open) => { if (!open) setDeletingExpense(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Supprimer la dépense</AlertDialogTitle>
            <AlertDialogDescription>
              Êtes-vous sûr de vouloir supprimer la dépense « {deletingExpense?.description} » ?
              Cette action est irréversible.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deletingExpense) {
                  deleteExpense.mutate(deletingExpense.id);
                  setDeletingExpense(null);
                }
              }}
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
