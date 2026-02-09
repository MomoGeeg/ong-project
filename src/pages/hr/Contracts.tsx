import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Search,
  Plus,
  Filter,
  Download,
  Eye,
  Edit,
  MoreHorizontal,
  FileText,
  Calendar,
  AlertTriangle,
  RefreshCw,
  Loader2,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useEmployees } from '@/hooks/useEmployees';
import { useContracts, useCreateContract, type CreateContractInput } from '@/hooks/useContracts';
import { toast } from 'sonner';

const contractStatusStyles: Record<string, string> = {
  active: 'status-active',
  expiring: 'status-warning',
  expired: 'status-danger',
  terminated: 'status-danger',
};

const contractTypeLabels: Record<string, string> = {
  permanent: 'CDI',
  'fixed-term': 'CDD',
  consultant: 'Consultant',
  intern: 'Stagiaire',
  CDI: 'CDI',
  CDD: 'CDD',
};

const Contracts = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isNewContractOpen, setIsNewContractOpen] = useState(false);
  
  // Form state for new contract
  const [newContract, setNewContract] = useState({
    employee_id: '',
    contract_type: '',
    start_date: '',
    end_date: '',
    details: '',
  });
  
  const { data: employees = [], isLoading: isLoadingEmployees } = useEmployees();
  const { data: contracts = [], isLoading: isLoadingContracts } = useContracts();
  const createContract = useCreateContract();

  const isLoading = isLoadingEmployees || isLoadingContracts;

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.employees?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === 'all' || contract.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getContractStatus = (endDate: string | null): string => {
    if (!endDate) return 'active';
    const end = new Date(endDate);
    const today = new Date();
    const diffDays = (end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    
    if (diffDays < 0) return 'expired';
    if (diffDays <= 90) return 'expiring';
    return 'active';
  };

  const expiringCount = contracts.filter((c) => getContractStatus(c.end_date) === 'expiring').length;
  const expiredCount = contracts.filter((c) => getContractStatus(c.end_date) === 'expired').length;

  const handleCreateContract = () => {
    if (!newContract.employee_id || !newContract.contract_type || !newContract.start_date) {
      toast.error('Veuillez remplir les champs obligatoires');
      return;
    }

    const contractInput: CreateContractInput = {
      employee_id: newContract.employee_id,
      contract_type: newContract.contract_type,
      start_date: newContract.start_date,
      end_date: newContract.end_date || null,
      details: newContract.details || null,
    };

    createContract.mutate(contractInput, {
      onSuccess: () => {
        setIsNewContractOpen(false);
        setNewContract({
          employee_id: '',
          contract_type: '',
          start_date: '',
          end_date: '',
          details: '',
        });
      },
    });
  };

  const formatDate = (date: string | null) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('fr-FR');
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
            <h1 className="page-title">Contrats & Avenants</h1>
            <p className="page-subtitle">Gérer les contrats de travail et les avenants</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Exporter
            </Button>
            <Dialog open={isNewContractOpen} onOpenChange={setIsNewContractOpen}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Nouveau contrat
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Créer un nouveau contrat</DialogTitle>
                  <DialogDescription>
                    Remplissez les informations du nouveau contrat
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label>Employé *</Label>
                    <Select 
                      value={newContract.employee_id} 
                      onValueChange={(v) => setNewContract(prev => ({ ...prev, employee_id: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un employé" />
                      </SelectTrigger>
                      <SelectContent>
                        {employees.map((emp) => (
                          <SelectItem key={emp.id} value={emp.id}>
                            {emp.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Type de contrat *</Label>
                    <Select 
                      value={newContract.contract_type}
                      onValueChange={(v) => setNewContract(prev => ({ ...prev, contract_type: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner le type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CDI">CDI</SelectItem>
                        <SelectItem value="CDD">CDD</SelectItem>
                        <SelectItem value="consultant">Consultant</SelectItem>
                        <SelectItem value="intern">Stage</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Date de début *</Label>
                      <Input 
                        type="date" 
                        value={newContract.start_date}
                        onChange={(e) => setNewContract(prev => ({ ...prev, start_date: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Date de fin</Label>
                      <Input 
                        type="date" 
                        value={newContract.end_date}
                        onChange={(e) => setNewContract(prev => ({ ...prev, end_date: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Détails</Label>
                    <Input 
                      placeholder="Ex: 45000€/an" 
                      value={newContract.details}
                      onChange={(e) => setNewContract(prev => ({ ...prev, details: e.target.value }))}
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button variant="outline" onClick={() => setIsNewContractOpen(false)}>
                      Annuler
                    </Button>
                    <Button 
                      onClick={handleCreateContract}
                      disabled={createContract.isPending}
                    >
                      {createContract.isPending ? 'Création...' : 'Créer le contrat'}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="kpi-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Contrats</p>
                <p className="text-2xl font-semibold">{contracts.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
            </div>
          </div>
          <div className="kpi-card border-warning/20 bg-warning/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Expirant bientôt</p>
                <p className="text-2xl font-semibold">{expiringCount}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-warning" />
              </div>
            </div>
          </div>
          <div className="kpi-card border-destructive/20 bg-destructive/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Expirés</p>
                <p className="text-2xl font-semibold">{expiredCount}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
            </div>
          </div>
          <div className="kpi-card border-info/20 bg-info/5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Employés</p>
                <p className="text-2xl font-semibold">{employees.length}</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-info" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="contracts" className="space-y-4">
          <TabsList>
            <TabsTrigger value="contracts">Contrats</TabsTrigger>
          </TabsList>

          <TabsContent value="contracts">
            {/* Filters */}
            <div className="bg-card rounded-lg border border-border p-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher par nom ou ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Statut" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les statuts</SelectItem>
                    <SelectItem value="active">Actif</SelectItem>
                    <SelectItem value="expired">Expiré</SelectItem>
                    <SelectItem value="terminated">Terminé</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Contracts Table */}
            <div className="bg-card rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="data-table-header">
                    <TableHead>Employé</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Période</TableHead>
                    <TableHead>Détails</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContracts.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                        Aucun contrat trouvé
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredContracts.map((contract) => {
                      const displayStatus = getContractStatus(contract.end_date);
                      return (
                        <TableRow key={contract.id} className="hover:bg-muted/50">
                          <TableCell>
                            <div>
                              <p className="font-medium text-sm">{contract.employees?.name || 'N/A'}</p>
                              <p className="text-xs text-muted-foreground">{contract.employees?.department}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="font-normal">
                              {contractTypeLabels[contract.contract_type] || contract.contract_type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">
                            <div>
                              <p>{formatDate(contract.start_date)}</p>
                              <p className="text-muted-foreground">→ {formatDate(contract.end_date)}</p>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium text-sm">{contract.details || '-'}</TableCell>
                          <TableCell>
                            <span className={cn('status-badge', contractStatusStyles[displayStatus])}>
                              {displayStatus === 'active' && 'Actif'}
                              {displayStatus === 'expiring' && 'Expire bientôt'}
                              {displayStatus === 'expired' && 'Expiré'}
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
                                  Voir détails
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="w-4 h-4 mr-2" />
                                  Modifier
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <RefreshCw className="w-4 h-4 mr-2" />
                                  Renouveler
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
                <span>Affichage de {filteredContracts.length} sur {contracts.length} contrats</span>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Contracts;
