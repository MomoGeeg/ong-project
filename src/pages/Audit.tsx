import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  Download,
  FileText,
  Calendar,
  CheckCircle,
  Clock,
  Filter,
  FileSpreadsheet,
  FileJson,
  Printer,
  History,
  Shield,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface AuditLog {
  id: string;
  action: string;
  module: 'hr' | 'finance' | 'documents' | 'settings' | 'auth';
  user: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}

interface ExportTemplate {
  id: string;
  name: string;
  description: string;
  format: 'xlsx' | 'csv' | 'pdf' | 'json';
  lastExported?: string;
  category: 'hr' | 'finance' | 'compliance';
}

const mockAuditLogs: AuditLog[] = [
  {
    id: '1',
    action: 'Création employé',
    module: 'hr',
    user: 'Marie Dupont',
    details: 'Nouvel employé créé: Lucas Petit',
    timestamp: '2024-01-15 14:32:05',
    ipAddress: '192.168.1.100',
  },
  {
    id: '2',
    action: 'Approbation dépense',
    module: 'finance',
    user: 'Jean Martin',
    details: 'Dépense EXP-003 approuvée (€320)',
    timestamp: '2024-01-15 13:45:22',
    ipAddress: '192.168.1.101',
  },
  {
    id: '3',
    action: 'Modification contrat',
    module: 'hr',
    user: 'Marie Dupont',
    details: 'Avenant ajouté au contrat CTR-002',
    timestamp: '2024-01-15 11:20:18',
    ipAddress: '192.168.1.100',
  },
  {
    id: '4',
    action: 'Téléchargement document',
    module: 'documents',
    user: 'Sophie Bernard',
    details: 'Document DOC-003 téléchargé',
    timestamp: '2024-01-15 10:15:33',
    ipAddress: '192.168.1.102',
  },
  {
    id: '5',
    action: 'Connexion',
    module: 'auth',
    user: 'Pierre Leroy',
    details: 'Connexion réussie',
    timestamp: '2024-01-15 09:00:12',
    ipAddress: '192.168.1.103',
  },
  {
    id: '6',
    action: 'Modification paramètres',
    module: 'settings',
    user: 'Marie Dupont',
    details: 'Paramètres de notification modifiés',
    timestamp: '2024-01-14 17:45:00',
    ipAddress: '192.168.1.100',
  },
  {
    id: '7',
    action: 'Rejet dépense',
    module: 'finance',
    user: 'Jean Martin',
    details: 'Dépense EXP-002 rejetée - document manquant',
    timestamp: '2024-01-14 16:30:45',
    ipAddress: '192.168.1.101',
  },
  {
    id: '8',
    action: 'Export données',
    module: 'hr',
    user: 'Marie Dupont',
    details: 'Export liste employés (format XLSX)',
    timestamp: '2024-01-14 15:22:10',
    ipAddress: '192.168.1.100',
  },
];

const exportTemplates: ExportTemplate[] = [
  {
    id: '1',
    name: 'Liste des employés',
    description: 'Export complet de tous les employés avec leurs informations',
    format: 'xlsx',
    lastExported: '2024-01-14',
    category: 'hr',
  },
  {
    id: '2',
    name: 'Rapport des contrats',
    description: 'Tous les contrats actifs, expirants et expirés',
    format: 'xlsx',
    lastExported: '2024-01-10',
    category: 'hr',
  },
  {
    id: '3',
    name: 'Journal des dépenses',
    description: 'Historique complet des dépenses avec statuts',
    format: 'xlsx',
    lastExported: '2024-01-12',
    category: 'finance',
  },
  {
    id: '4',
    name: 'Rapport de conformité',
    description: 'État de conformité documentaire et RH',
    format: 'pdf',
    category: 'compliance',
  },
  {
    id: '5',
    name: 'Données pour audit externe',
    description: 'Export JSON des données pour auditeurs',
    format: 'json',
    category: 'compliance',
  },
  {
    id: '6',
    name: 'Budget vs Dépenses',
    description: 'Comparaison budget/dépenses par mois et catégorie',
    format: 'xlsx',
    lastExported: '2024-01-05',
    category: 'finance',
  },
];

const moduleLabels = {
  hr: 'RH',
  finance: 'Finance',
  documents: 'Documents',
  settings: 'Paramètres',
  auth: 'Authentification',
};

const moduleStyles = {
  hr: 'bg-primary/10 text-primary',
  finance: 'bg-success/10 text-success',
  documents: 'bg-info/10 text-info',
  settings: 'bg-muted text-muted-foreground',
  auth: 'bg-warning/10 text-warning',
};

const formatIcons = {
  xlsx: FileSpreadsheet,
  csv: FileText,
  pdf: FileText,
  json: FileJson,
};

const Audit = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const filteredLogs = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesModule = moduleFilter === 'all' || log.module === moduleFilter;
    return matchesSearch && matchesModule;
  });

  const complianceMetrics = {
    documentsComplete: 85,
    contractsValid: 92,
    expensesDocumented: 78,
    overallScore: 85,
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        {/* Page Header */}
        <div className="page-header flex items-center justify-between">
          <div>
            <h1 className="page-title">Audit & Exports</h1>
            <p className="page-subtitle">Journal d'audit et exports de données</p>
          </div>
          <Button variant="outline" size="sm">
            <Printer className="w-4 h-4 mr-2" />
            Imprimer rapport
          </Button>
        </div>

        {/* Compliance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground">Score global</p>
                  <p className="text-2xl font-semibold">{complianceMetrics.overallScore}%</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-success" />
                </div>
              </div>
              <Progress value={complianceMetrics.overallScore} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground">Documents complets</p>
                  <p className="text-2xl font-semibold">{complianceMetrics.documentsComplete}%</p>
                </div>
                <FileText className="w-5 h-5 text-muted-foreground" />
              </div>
              <Progress value={complianceMetrics.documentsComplete} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground">Contrats valides</p>
                  <p className="text-2xl font-semibold">{complianceMetrics.contractsValid}%</p>
                </div>
                <CheckCircle className="w-5 h-5 text-muted-foreground" />
              </div>
              <Progress value={complianceMetrics.contractsValid} className="h-2" />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-sm text-muted-foreground">Dépenses documentées</p>
                  <p className="text-2xl font-semibold">{complianceMetrics.expensesDocumented}%</p>
                </div>
                <FileSpreadsheet className="w-5 h-5 text-muted-foreground" />
              </div>
              <Progress value={complianceMetrics.expensesDocumented} className="h-2" />
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="audit" className="space-y-4">
          <TabsList>
            <TabsTrigger value="audit">
              <History className="w-4 h-4 mr-2" />
              Journal d'audit
            </TabsTrigger>
            <TabsTrigger value="exports">
              <Download className="w-4 h-4 mr-2" />
              Exports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="audit">
            {/* Filters */}
            <div className="bg-card rounded-lg border border-border p-4 mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Rechercher dans les logs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={moduleFilter} onValueChange={setModuleFilter}>
                  <SelectTrigger className="w-[150px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Module" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="hr">RH</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="documents">Documents</SelectItem>
                    <SelectItem value="settings">Paramètres</SelectItem>
                    <SelectItem value="auth">Auth</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-[150px]">
                    <Calendar className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Période" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tout</SelectItem>
                    <SelectItem value="today">Aujourd'hui</SelectItem>
                    <SelectItem value="week">7 derniers jours</SelectItem>
                    <SelectItem value="month">30 derniers jours</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Exporter logs
                </Button>
              </div>
            </div>

            {/* Audit Logs Table */}
            <div className="bg-card rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="data-table-header">
                    <TableHead>Horodatage</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Module</TableHead>
                    <TableHead>Utilisateur</TableHead>
                    <TableHead>Détails</TableHead>
                    <TableHead>IP</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm text-muted-foreground">
                        {log.timestamp}
                      </TableCell>
                      <TableCell className="font-medium text-sm">{log.action}</TableCell>
                      <TableCell>
                        <Badge className={cn('font-normal', moduleStyles[log.module])}>
                          {moduleLabels[log.module]}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{log.user}</TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-[250px] truncate">
                        {log.details}
                      </TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {log.ipAddress}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
                <span>{filteredLogs.length} entrées affichées</span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" disabled>
                    Précédent
                  </Button>
                  <Button variant="outline" size="sm">
                    Suivant
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="exports">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {exportTemplates.map((template) => {
                const FormatIcon = formatIcons[template.format];
                return (
                  <Card key={template.id} className="hover:shadow-md transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <FormatIcon className="w-5 h-5 text-primary" />
                        </div>
                        <Badge variant="outline" className="uppercase text-xs">
                          {template.format}
                        </Badge>
                      </div>
                      <CardTitle className="text-base mt-3">{template.name}</CardTitle>
                      <CardDescription className="text-sm">
                        {template.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-muted-foreground">
                          {template.lastExported ? (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              Dernier export: {template.lastExported}
                            </span>
                          ) : (
                            <span>Jamais exporté</span>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="sm">
                            <Download className="w-4 h-4 mr-1" />
                            Export
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Audit;
