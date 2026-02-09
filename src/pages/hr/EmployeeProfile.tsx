import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ArrowLeft,
  Edit,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Building,
  FileText,
  DollarSign,
  Clock,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { cn } from '@/lib/utils';

const mockEmployee = {
  id: '1',
  name: 'Marie Dupont',
  email: 'marie.dupont@ngo.org',
  phone: '+33 6 12 34 56 78',
  department: 'Administration',
  position: 'Responsable RH',
  status: 'active' as const,
  contractEnd: '2025-12-31',
  contractStart: '2020-03-15',
  contractType: 'CDI',
  salary: '45 000€/an',
  location: 'Paris, France',
  manager: 'Jean Martin',
  employeeId: 'EMP-001',
};

const contractHistory = [
  {
    id: '1',
    type: 'Renouvellement de contrat',
    date: '2023-03-15',
    details: 'Extension de 2 ans',
    status: 'completed',
  },
  {
    id: '2',
    type: 'Ajustement salarial',
    date: '2022-01-01',
    details: 'Augmentation de 5%',
    status: 'completed',
  },
  {
    id: '3',
    type: 'Contrat initial',
    date: '2020-03-15',
    details: 'Contrat de 3 ans',
    status: 'completed',
  },
];

const documents = [
  { id: '1', name: 'Contrat de travail', type: 'PDF', date: '2020-03-15' },
  { id: '2', name: 'Avenant n°1', type: 'PDF', date: '2023-03-15' },
  { id: '3', name: 'Copie pièce d\'identité', type: 'PDF', date: '2020-03-15' },
  { id: '4', name: 'Déclaration fiscale', type: 'PDF', date: '2024-01-15' },
];

const EmployeeProfile = () => {
  const { id } = useParams();

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <DashboardLayout>
      <div className="animate-fade-in">
        {/* Back Button */}
        <Link
          to="/hr/employees"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Retour aux employés
        </Link>

        {/* Profile Header */}
        <div className="bg-card rounded-lg border border-border p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                {getInitials(mockEmployee.name)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-semibold text-foreground">
                  {mockEmployee.name}
                </h1>
                <span className={cn('status-badge status-active')}>
                  Actif
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Building className="w-4 h-4" />
                  {mockEmployee.position}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {mockEmployee.location}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  {mockEmployee.email}
                </span>
              </div>
            </div>
            <Button>
              <Edit className="w-4 h-4 mr-2" />
              Modifier le profil
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="contracts">Contrats</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
            <TabsTrigger value="payroll">Paie</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Personal Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Informations personnelles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <p className="text-sm">{mockEmployee.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Téléphone</p>
                      <p className="text-sm">{mockEmployee.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Localisation</p>
                      <p className="text-sm">{mockEmployee.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Employment Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Détails d'emploi</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Building className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Département</p>
                      <p className="text-sm">{mockEmployee.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Date d'embauche</p>
                      <p className="text-sm">{mockEmployee.contractStart}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">ID Employé</p>
                      <p className="text-sm">{mockEmployee.employeeId}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contract Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Statut du contrat</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Type de contrat</p>
                      <p className="text-sm">{mockEmployee.contractType}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Fin de contrat</p>
                      <p className="text-sm">{mockEmployee.contractEnd}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Salaire</p>
                      <p className="text-sm">{mockEmployee.salary}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="contracts">
            <Card>
              <CardHeader>
                <CardTitle>Historique des contrats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contractHistory.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 rounded-lg border border-border"
                    >
                      <div>
                        <p className="font-medium text-sm">{item.type}</p>
                        <p className="text-xs text-muted-foreground">{item.details}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">{item.date}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          Terminé
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Documents</CardTitle>
                <Button size="sm">Télécharger un document</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {doc.type} • {doc.date}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Voir
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payroll">
            <Card>
              <CardHeader>
                <CardTitle>Informations de paie</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  Les détails et l'historique de paie seront affichés ici.
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default EmployeeProfile;
