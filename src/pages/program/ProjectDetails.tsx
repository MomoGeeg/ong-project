 import { DashboardLayout } from '@/components/layout/DashboardLayout';
 import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
 import { Button } from '@/components/ui/button';
 import { Badge } from '@/components/ui/badge';
 import { Progress } from '@/components/ui/progress';
 import { Avatar, AvatarFallback } from '@/components/ui/avatar';
 import { useNavigate, useParams } from 'react-router-dom';
 import {
   ArrowLeft,
   Calendar,
   Users,
   Wallet,
   Target,
   CheckCircle2,
   Clock,
   AlertCircle,
 } from 'lucide-react';
 
 // Mock data for projects (same as Projects.tsx)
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
     objectives: [
       { id: '1', name: 'Construction de 5 écoles', progress: 80, status: 'in_progress' },
       { id: '2', name: 'Formation de 50 enseignants', progress: 100, status: 'completed' },
       { id: '3', name: 'Distribution de 1000 kits scolaires', progress: 60, status: 'in_progress' },
     ],
     team: [
       { id: '1', name: 'Amadou Diallo', role: 'Chef de projet' },
       { id: '3', name: 'Moussa Sow', role: 'Responsable suivi-évaluation' },
       { id: '6', name: 'Mariama Sy', role: 'Assistante programme' },
     ],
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
     objectives: [
       { id: '1', name: 'Campagne de vaccination', progress: 50, status: 'in_progress' },
       { id: '2', name: 'Formation agents de santé', progress: 30, status: 'in_progress' },
       { id: '3', name: 'Installation points d\'eau', progress: 20, status: 'pending' },
     ],
     team: [
       { id: '1', name: 'Amadou Diallo', role: 'Chef de projet' },
       { id: '4', name: 'Aissatou Ba', role: 'Chargée de communication' },
     ],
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
     objectives: [
       { id: '1', name: 'Identification des bénéficiaires', progress: 40, status: 'in_progress' },
       { id: '2', name: 'Mise en place des formations', progress: 10, status: 'pending' },
       { id: '3', name: 'Création fonds de micro-crédit', progress: 0, status: 'pending' },
     ],
     team: [
       { id: '2', name: 'Fatou Ndiaye', role: 'Coordinatrice terrain' },
       { id: '4', name: 'Aissatou Ba', role: 'Chargée de communication' },
     ],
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
     objectives: [
       { id: '1', name: 'Formation techniques agricoles', progress: 100, status: 'completed' },
       { id: '2', name: 'Distribution semences améliorées', progress: 100, status: 'completed' },
       { id: '3', name: 'Création coopératives', progress: 100, status: 'completed' },
     ],
     team: [
       { id: '3', name: 'Moussa Sow', role: 'Responsable suivi-évaluation' },
       { id: '5', name: 'Ibrahima Fall', role: 'Agent de terrain' },
     ],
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
 
 const getObjectiveIcon = (status: string) => {
   switch (status) {
     case 'completed':
       return <CheckCircle2 className="w-5 h-5 text-primary" />;
     case 'in_progress':
      return <Clock className="w-5 h-5 text-secondary-foreground" />;
     case 'pending':
       return <AlertCircle className="w-5 h-5 text-muted-foreground" />;
     default:
       return <AlertCircle className="w-5 h-5 text-muted-foreground" />;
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
     month: 'long',
     year: 'numeric',
   });
 };
 
 const getInitials = (name: string) => {
   return name
     .split(' ')
     .map((n) => n[0])
     .join('')
     .toUpperCase();
 };
 
 const ProjectDetails = () => {
   const { projectId } = useParams();
   const navigate = useNavigate();
 
   const project = mockProjects.find((p) => p.id === projectId);
 
   if (!project) {
     return (
       <DashboardLayout>
         <div className="flex flex-col items-center justify-center h-[50vh]">
           <h2 className="text-xl font-semibold mb-4">Projet non trouvé</h2>
           <Button onClick={() => navigate('/projects')}>
             <ArrowLeft className="w-4 h-4 mr-2" />
             Retour aux projets
           </Button>
         </div>
       </DashboardLayout>
     );
   }
 
   const completedObjectives = project.objectives.filter((o) => o.status === 'completed').length;
 
   return (
     <DashboardLayout>
       <div className="animate-fade-in">
         {/* Header */}
         <div className="page-header">
           <Button variant="ghost" onClick={() => navigate('/projects')} className="mb-4">
             <ArrowLeft className="w-4 h-4 mr-2" />
             Retour aux projets
           </Button>
           <div className="flex justify-between items-start">
             <div>
               <div className="flex items-center gap-3 mb-2">
                 <h1 className="page-title">{project.name}</h1>
                 {getStatusBadge(project.status)}
               </div>
               <p className="page-subtitle">{project.description}</p>
             </div>
             <Button>Modifier le projet</Button>
           </div>
         </div>
 
         {/* Overview Cards */}
         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
           <Card>
             <CardHeader className="pb-2">
               <CardDescription className="flex items-center gap-2">
                 <Target className="w-4 h-4" />
                 Progression
               </CardDescription>
               <CardTitle className="text-2xl">{project.progress}%</CardTitle>
             </CardHeader>
             <CardContent>
               <Progress value={project.progress} className="h-2" />
             </CardContent>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription className="flex items-center gap-2">
                 <Wallet className="w-4 h-4" />
                 Budget
               </CardDescription>
               <CardTitle className="text-2xl">{formatCurrency(project.budget)}</CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription className="flex items-center gap-2">
                 <Users className="w-4 h-4" />
                 Équipe
               </CardDescription>
               <CardTitle className="text-2xl">{project.teamSize} membres</CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription className="flex items-center gap-2">
                 <Calendar className="w-4 h-4" />
                 Période
               </CardDescription>
               <CardTitle className="text-lg">
                 {formatDate(project.startDate)} - {formatDate(project.endDate)}
               </CardTitle>
             </CardHeader>
           </Card>
         </div>
 
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           {/* Objectives */}
           <Card className="lg:col-span-2">
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Target className="w-5 h-5" />
                 Objectifs du projet
               </CardTitle>
               <CardDescription>
                 {completedObjectives}/{project.objectives.length} objectifs complétés
               </CardDescription>
             </CardHeader>
             <CardContent>
               <div className="space-y-4">
                 {project.objectives.map((objective) => (
                   <div
                     key={objective.id}
                    className="flex items-center gap-4 p-4 rounded-lg border"
                   >
                     {getObjectiveIcon(objective.status)}
                     <div className="flex-1">
                       <p className="font-medium">{objective.name}</p>
                       <div className="flex items-center gap-2 mt-2">
                         <Progress value={objective.progress} className="h-2 flex-1" />
                         <span className="text-sm text-muted-foreground w-12">
                           {objective.progress}%
                         </span>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             </CardContent>
           </Card>
 
           {/* Team */}
           <Card>
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <Users className="w-5 h-5" />
                 Équipe projet
               </CardTitle>
               <CardDescription>Membres assignés au projet</CardDescription>
             </CardHeader>
             <CardContent>
               <div className="space-y-4">
                 {project.team.map((member) => (
                   <div key={member.id} className="flex items-center gap-3">
                     <Avatar>
                       <AvatarFallback className="bg-primary/10 text-primary">
                         {getInitials(member.name)}
                       </AvatarFallback>
                     </Avatar>
                     <div>
                       <p className="font-medium">{member.name}</p>
                       <p className="text-sm text-muted-foreground">{member.role}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </CardContent>
           </Card>
         </div>
       </div>
     </DashboardLayout>
   );
 };
 
 export default ProjectDetails;