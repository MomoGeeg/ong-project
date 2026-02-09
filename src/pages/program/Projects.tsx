 import { DashboardLayout } from '@/components/layout/DashboardLayout';
 import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
 import { Button } from '@/components/ui/button';
 import { Badge } from '@/components/ui/badge';
 import { Progress } from '@/components/ui/progress';
 import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
 } from '@/components/ui/table';
 import { FolderOpen, Plus, Calendar, Users, MoreHorizontal } from 'lucide-react';
 import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
 } from '@/components/ui/dropdown-menu';
import { useNavigate } from 'react-router-dom';
 
 // Mock data for projects
 const mockProjects = [
   {
     id: '1',
     name: 'Programme Éducation Rurale',
     description: 'Amélioration de l\'accès à l\'éducation dans les zones rurales',
     status: 'active',
     progress: 75,
     startDate: '2025-01-15',
     endDate: '2025-12-31',
     teamSize: 8,
     budget: 45000000,
   },
   {
     id: '2',
     name: 'Santé Communautaire',
     description: 'Sensibilisation et prévention sanitaire dans les villages',
     status: 'active',
     progress: 45,
     startDate: '2025-03-01',
     endDate: '2026-02-28',
     teamSize: 12,
     budget: 60000000,
   },
   {
     id: '3',
     name: 'Autonomisation des Femmes',
     description: 'Formation et accompagnement des femmes entrepreneures',
     status: 'planning',
     progress: 15,
     startDate: '2025-06-01',
     endDate: '2026-05-31',
     teamSize: 6,
     budget: 35000000,
   },
   {
     id: '4',
     name: 'Agriculture Durable',
     description: 'Promotion des pratiques agricoles respectueuses de l\'environnement',
     status: 'completed',
     progress: 100,
     startDate: '2024-01-01',
     endDate: '2024-12-31',
     teamSize: 10,
     budget: 50000000,
   },
 ];
 
 const getStatusBadge = (status: string) => {
   switch (status) {
     case 'active':
      return <Badge variant="default">Actif</Badge>;
     case 'planning':
      return <Badge variant="secondary">Planification</Badge>;
     case 'completed':
      return <Badge variant="outline">Terminé</Badge>;
     case 'paused':
      return <Badge variant="destructive">En pause</Badge>;
     default:
       return <Badge variant="outline">{status}</Badge>;
   }
 };
 
 const formatCurrency = (amount: number) => {
   return new Intl.NumberFormat('fr-FR', {
     style: 'currency',
     currency: 'XOF',
     minimumFractionDigits: 0,
   }).format(amount);
 };
 
 const formatDate = (dateString: string) => {
   return new Date(dateString).toLocaleDateString('fr-FR', {
     day: 'numeric',
     month: 'short',
     year: 'numeric',
   });
 };
 
 const Projects = () => {
  const navigate = useNavigate();

  const handleViewProject = (projectId: string) => {
    navigate(`/projects/${projectId}`);
  };

   return (
     <DashboardLayout>
       <div className="animate-fade-in">
         <div className="page-header flex justify-between items-start">
           <div>
             <h1 className="page-title">Projets</h1>
             <p className="page-subtitle">Gestion et suivi des projets du programme</p>
           </div>
           <Button>
             <Plus className="w-4 h-4 mr-2" />
             Nouveau projet
           </Button>
         </div>
 
         {/* Summary Cards */}
         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>Total projets</CardDescription>
               <CardTitle className="text-2xl">{mockProjects.length}</CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>Projets actifs</CardDescription>
              <CardTitle className="text-2xl text-primary">
                 {mockProjects.filter((p) => p.status === 'active').length}
               </CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>En planification</CardDescription>
              <CardTitle className="text-2xl text-muted-foreground">
                 {mockProjects.filter((p) => p.status === 'planning').length}
               </CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>Terminés</CardDescription>
              <CardTitle className="text-2xl text-muted-foreground">
                 {mockProjects.filter((p) => p.status === 'completed').length}
               </CardTitle>
             </CardHeader>
           </Card>
         </div>
 
         {/* Projects Table */}
         <Card>
           <CardHeader>
             <CardTitle className="flex items-center gap-2">
               <FolderOpen className="w-5 h-5" />
               Liste des projets
             </CardTitle>
             <CardDescription>Vue d'ensemble de tous les projets</CardDescription>
           </CardHeader>
           <CardContent>
             <Table>
               <TableHeader>
                 <TableRow>
                   <TableHead>Projet</TableHead>
                   <TableHead>Statut</TableHead>
                   <TableHead>Progression</TableHead>
                   <TableHead>Période</TableHead>
                   <TableHead>Équipe</TableHead>
                   <TableHead>Budget</TableHead>
                   <TableHead className="w-10"></TableHead>
                 </TableRow>
               </TableHeader>
               <TableBody>
                 {mockProjects.map((project) => (
                   <TableRow key={project.id}>
                     <TableCell>
                       <div>
                         <p className="font-medium">{project.name}</p>
                         <p className="text-sm text-muted-foreground">{project.description}</p>
                       </div>
                     </TableCell>
                     <TableCell>{getStatusBadge(project.status)}</TableCell>
                     <TableCell>
                       <div className="w-32">
                         <div className="flex justify-between text-sm mb-1">
                           <span>{project.progress}%</span>
                         </div>
                         <Progress value={project.progress} className="h-2" />
                       </div>
                     </TableCell>
                     <TableCell>
                       <div className="flex items-center gap-1 text-sm text-muted-foreground">
                         <Calendar className="w-4 h-4" />
                         <span>
                           {formatDate(project.startDate)} - {formatDate(project.endDate)}
                         </span>
                       </div>
                     </TableCell>
                     <TableCell>
                       <div className="flex items-center gap-1">
                         <Users className="w-4 h-4 text-muted-foreground" />
                         <span>{project.teamSize}</span>
                       </div>
                     </TableCell>
                     <TableCell>{formatCurrency(project.budget)}</TableCell>
                     <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewProject(project.id)}
                        >
                          Voir
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewProject(project.id)}>
                              Voir détails
                            </DropdownMenuItem>
                            <DropdownMenuItem>Modifier</DropdownMenuItem>
                            <DropdownMenuItem>Gérer l'équipe</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Archiver</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                     </TableCell>
                   </TableRow>
                 ))}
               </TableBody>
             </Table>
           </CardContent>
         </Card>
       </div>
     </DashboardLayout>
   );
 };
 
 export default Projects;