import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';
import {
  Popover, PopoverContent, PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import {
  Search, Filter, Download, Eye, FileText, Image, CheckCircle, XCircle, Clock, Loader2, CalendarIcon, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { useExpenses, Expense } from '@/hooks/useExpenses';

const statusStyles = {
  approved: { class: 'status-active', icon: CheckCircle, label: 'Vérifié' },
  pending: { class: 'status-warning', icon: Clock, label: 'En attente' },
  rejected: { class: 'status-danger', icon: XCircle, label: 'Rejeté' },
};

const getFileType = (url: string): 'pdf' | 'image' => {
  const lower = url.toLowerCase();
  if (lower.endsWith('.pdf')) return 'pdf';
  return 'image';
};

const SupportingDocuments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState<Date | undefined>();
  const [dateTo, setDateTo] = useState<Date | undefined>();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { data: expenses = [], isLoading } = useExpenses();

  // Only expenses with a receipt
  const expensesWithReceipt = useMemo(
    () => expenses.filter((e) => e.has_receipt && e.receipt_url),
    [expenses]
  );

  const categories = useMemo(() => {
    const cats = new Set(expensesWithReceipt.map((e) => e.category));
    return Array.from(cats).sort();
  }, [expensesWithReceipt]);

  const filtered = useMemo(() => {
    return expensesWithReceipt.filter((e) => {
      const matchesSearch =
        e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (e.project?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
      const matchesStatus = statusFilter === 'all' || e.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || e.category === categoryFilter;
      const expDate = new Date(e.submitted_date);
      const matchesFrom = !dateFrom || expDate >= dateFrom;
      const matchesTo = !dateTo || expDate <= dateTo;
      return matchesSearch && matchesStatus && matchesCategory && matchesFrom && matchesTo;
    });
  }, [expensesWithReceipt, searchTerm, statusFilter, categoryFilter, dateFrom, dateTo]);

  const verifiedCount = expensesWithReceipt.filter((e) => e.status === 'approved').length;
  const pendingCount = expensesWithReceipt.filter((e) => e.status === 'pending').length;
  const rejectedCount = expensesWithReceipt.filter((e) => e.status === 'rejected').length;
  const total = expensesWithReceipt.length;
  const complianceRate = total > 0 ? Math.round((verifiedCount / total) * 100) : 0;

  // Expenses missing receipts
  const missingReceipts = useMemo(
    () => expenses.filter((e) => !e.has_receipt || !e.receipt_url),
    [expenses]
  );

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
        {/* Header */}
        <div className="page-header flex items-center justify-between">
          <div>
            <h1 className="page-title">Documents Justificatifs</h1>
            <p className="page-subtitle">Consulter les reçus et pièces justificatives des dépenses</p>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="kpi-card">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-muted-foreground">Taux de conformité</p>
                <p className="text-2xl font-semibold">{complianceRate}%</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
            </div>
            <Progress value={complianceRate} className="h-2" />
          </div>
          <div className="kpi-card border-success/20 bg-success/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Vérifiés</p>
                <p className="text-2xl font-semibold">{verifiedCount}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
            </div>
          </div>
          <div className="kpi-card border-warning/20 bg-warning/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">En attente</p>
                <p className="text-2xl font-semibold">{pendingCount}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-warning" />
              </div>
            </div>
          </div>
          <div className="kpi-card border-destructive/20 bg-destructive/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rejetés</p>
                <p className="text-2xl font-semibold">{rejectedCount}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <XCircle className="w-5 h-5 text-destructive" />
              </div>
            </div>
          </div>
        </div>

        {/* Missing Documents Alert */}
        {missingReceipts.length > 0 && (
          <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <FileText className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-sm mb-1">Documents manquants</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  {missingReceipts.length} dépense(s) sans justificatif :
                </p>
                <div className="flex flex-wrap gap-2">
                  {missingReceipts.slice(0, 5).map((e) => (
                    <Badge key={e.id} variant="outline">
                      {e.description} — {Number(e.amount).toLocaleString('fr-FR')} {e.currency}
                    </Badge>
                  ))}
                  {missingReceipts.length > 5 && (
                    <Badge variant="outline">+{missingReceipts.length - 5} autres</Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-card rounded-lg border border-border p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par description ou projet..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Statut" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous</SelectItem>
                <SelectItem value="approved">Vérifiés</SelectItem>
                <SelectItem value="pending">En attente</SelectItem>
                <SelectItem value="rejected">Rejetés</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[160px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Catégorie" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes catégories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col md:flex-row gap-4 mt-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-[180px] justify-start text-left font-normal", !dateFrom && "text-muted-foreground")}>
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  {dateFrom ? format(dateFrom, 'dd/MM/yyyy') : 'Date début'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={dateFrom} onSelect={setDateFrom} initialFocus className="p-3 pointer-events-auto" locale={fr} />
              </PopoverContent>
            </Popover>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className={cn("w-[180px] justify-start text-left font-normal", !dateTo && "text-muted-foreground")}>
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  {dateTo ? format(dateTo, 'dd/MM/yyyy') : 'Date fin'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar mode="single" selected={dateTo} onSelect={setDateTo} initialFocus className="p-3 pointer-events-auto" locale={fr} />
              </PopoverContent>
            </Popover>
            {(dateFrom || dateTo || categoryFilter !== 'all') && (
              <Button variant="ghost" size="sm" onClick={() => { setDateFrom(undefined); setDateTo(undefined); setCategoryFilter('all'); }}>
                <X className="w-4 h-4 mr-1" />
                Réinitialiser
              </Button>
            )}
          </div>
        </div>

        {/* Documents Table */}
        <div className="bg-card rounded-lg border border-border">
          <Table>
            <TableHeader>
              <TableRow className="data-table-header">
                <TableHead>Document</TableHead>
                <TableHead>Dépense</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                    Aucun document justificatif trouvé
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((expense) => {
                  const fileType = getFileType(expense.receipt_url!);
                  const FileIcon = fileType === 'pdf' ? FileText : Image;
                  const statusKey = expense.status as keyof typeof statusStyles;
                  const StatusInfo = statusStyles[statusKey] || statusStyles.pending;
                  const StatusIcon = StatusInfo.icon;

                  return (
                    <TableRow key={expense.id} className="hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <FileIcon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">Justificatif</p>
                            <p className="text-xs text-muted-foreground uppercase">{fileType}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm font-medium">{expense.description}</p>
                        {expense.project && (
                          <p className="text-xs text-muted-foreground">{expense.project}</p>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-normal">{expense.category}</Badge>
                      </TableCell>
                      <TableCell className="text-sm font-medium">
                        {Number(expense.amount).toLocaleString('fr-FR')} {expense.currency}
                      </TableCell>
                      <TableCell className="text-sm">{expense.submitted_date}</TableCell>
                      <TableCell>
                        <span className={cn('status-badge flex items-center gap-1', StatusInfo.class)}>
                          <StatusIcon className="w-3 h-3" />
                          {StatusInfo.label}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost" size="icon"
                            onClick={() => setPreviewUrl(expense.receipt_url)}
                            title="Consulter"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost" size="icon" asChild
                            title="Télécharger"
                          >
                            <a href={expense.receipt_url!} download target="_blank" rel="noopener noreferrer">
                              <Download className="w-4 h-4" />
                            </a>
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
          <div className="p-4 border-t border-border text-sm text-muted-foreground">
            {filtered.length} document(s) sur {total}
          </div>
        </div>

        {/* Document Preview Dialog */}
        <Dialog open={!!previewUrl} onOpenChange={(open) => !open && setPreviewUrl(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh]">
            <DialogHeader>
              <div className="flex items-center justify-between pr-6">
                <DialogTitle>Aperçu du document</DialogTitle>
                {previewUrl && (
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={previewUrl} target="_blank" rel="noopener noreferrer">
                        <Eye className="w-4 h-4 mr-2" />
                        Ouvrir
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a href={previewUrl} download target="_blank" rel="noopener noreferrer">
                        <Download className="w-4 h-4 mr-2" />
                        Télécharger
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            </DialogHeader>
            {previewUrl && (
              <div className="w-full overflow-auto max-h-[75vh] rounded border border-border">
                {getFileType(previewUrl) === 'pdf' ? (
                  <iframe src={previewUrl} className="w-full h-[70vh] border-0" />
                ) : (
                  <img src={previewUrl} alt="Justificatif" className="w-full h-auto object-contain" />
                )}
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default SupportingDocuments;
