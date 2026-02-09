 import { DashboardLayout } from '@/components/layout/DashboardLayout';
 import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
 import { Button } from '@/components/ui/button';
 import { Badge } from '@/components/ui/badge';
 import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, Plus, Mail, Phone, Briefcase, Building2 } from 'lucide-react';
 
 // Mock data for team members
 const mockTeamMembers = [
   {
     id: '1',
     name: 'Amadou Diallo',
     role: 'Chef de projet',
     email: 'amadou.diallo@fodde.org',
     phone: '+221 77 123 45 67',
     projects: ['Programme Éducation Rurale', 'Santé Communautaire'],
     status: 'active',
     department: 'Programme',
   },
   {
     id: '2',
     name: 'Fatou Ndiaye',
     role: 'Coordinatrice terrain',
     email: 'fatou.ndiaye@fodde.org',
     phone: '+221 77 234 56 78',
     projects: ['Autonomisation des Femmes'],
     status: 'active',
     department: 'Terrain',
   },
   {
     id: '3',
     name: 'Moussa Sow',
     role: 'Responsable suivi-évaluation',
     email: 'moussa.sow@fodde.org',
     phone: '+221 77 345 67 89',
     projects: ['Programme Éducation Rurale', 'Agriculture Durable'],
     status: 'active',
     department: 'S&E',
   },
   {
     id: '4',
     name: 'Aissatou Ba',
     role: 'Chargée de communication',
     email: 'aissatou.ba@fodde.org',
     phone: '+221 77 456 78 90',
     projects: ['Santé Communautaire', 'Autonomisation des Femmes'],
     status: 'active',
     department: 'Communication',
   },
   {
     id: '5',
     name: 'Ibrahima Fall',
     role: 'Agent de terrain',
     email: 'ibrahima.fall@fodde.org',
     phone: '+221 77 567 89 01',
     projects: ['Agriculture Durable'],
     status: 'congé',
     department: 'Terrain',
   },
   {
     id: '6',
     name: 'Mariama Sy',
     role: 'Assistante programme',
     email: 'mariama.sy@fodde.org',
     phone: '+221 77 678 90 12',
     projects: ['Programme Éducation Rurale'],
     status: 'active',
     department: 'Programme',
   },
 ];
 
 const getInitials = (name: string) => {
   return name
     .split(' ')
     .map((n) => n[0])
     .join('')
     .toUpperCase();
 };
 
 const getStatusBadge = (status: string) => {
   switch (status) {
     case 'active':
      return <Badge variant="default">Actif</Badge>;
     case 'congé':
      return <Badge variant="secondary">En congé</Badge>;
     case 'inactif':
      return <Badge variant="outline">Inactif</Badge>;
     default:
       return <Badge variant="outline">{status}</Badge>;
   }
 };
 
 const Team = () => {
   const activeCount = mockTeamMembers.filter((m) => m.status === 'active').length;
   const departments = [...new Set(mockTeamMembers.map((m) => m.department))];
 
  // Group members by department
  const membersByDepartment = departments.reduce((acc, dept) => {
    acc[dept] = mockTeamMembers.filter((m) => m.department === dept);
    return acc;
  }, {} as Record<string, typeof mockTeamMembers>);

   return (
     <DashboardLayout>
       <div className="animate-fade-in">
         <div className="page-header flex justify-between items-start">
           <div>
             <h1 className="page-title">Équipe</h1>
             <p className="page-subtitle">Gestion des membres de l'équipe programme</p>
           </div>
           <Button>
             <Plus className="w-4 h-4 mr-2" />
             Ajouter un membre
           </Button>
         </div>
 
         {/* Summary Cards */}
         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>Total membres</CardDescription>
               <CardTitle className="text-2xl">{mockTeamMembers.length}</CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>Membres actifs</CardDescription>
              <CardTitle className="text-2xl text-primary">{activeCount}</CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>Départements</CardDescription>
               <CardTitle className="text-2xl">{departments.length}</CardTitle>
             </CardHeader>
           </Card>
           <Card>
             <CardHeader className="pb-2">
               <CardDescription>En congé</CardDescription>
              <CardTitle className="text-2xl text-muted-foreground">
                 {mockTeamMembers.filter((m) => m.status === 'congé').length}
               </CardTitle>
             </CardHeader>
           </Card>
         </div>
 
        {/* Team by Department */}
        <div className="space-y-6">
          {departments.map((department) => (
            <Card key={department}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5" />
                  {department}
                  <Badge variant="secondary" className="ml-2">
                    {membersByDepartment[department].length} membre{membersByDepartment[department].length > 1 ? 's' : ''}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Équipe {department} - {membersByDepartment[department].filter(m => m.status === 'active').length} actif(s)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {membersByDepartment[department].map((member) => (
                    <Card key={member.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <Avatar className="w-12 h-12">
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {getInitials(member.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-semibold truncate">{member.name}</h3>
                              {getStatusBadge(member.status)}
                            </div>
                            <p className="text-sm text-muted-foreground">{member.role}</p>
                          </div>
                         </div>
 
                        <div className="mt-4 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Mail className="w-4 h-4" />
                            <span className="truncate">{member.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="w-4 h-4" />
                            <span>{member.phone}</span>
                          </div>
                        </div>
 
                        <div className="mt-4">
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                            <Briefcase className="w-4 h-4" />
                            <span>Projets assignés ({member.projects.length})</span>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {member.projects.map((project, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {project}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
       </div>
     </DashboardLayout>
   );
 };
 
 export default Team;