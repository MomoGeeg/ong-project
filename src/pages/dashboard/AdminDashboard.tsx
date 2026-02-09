import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Shield, Settings, Activity } from 'lucide-react';
import { useUsers } from '@/hooks/useUsers';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const AdminDashboard = () => {
  const { users, isLoading } = useUsers();

  const stats = {
    totalUsers: users.length,
    admins: users.filter((u) => u.role === 'admin').length,
    activeToday: users.length, // Placeholder
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tableau de bord Administrateur</h1>
          <p className="text-muted-foreground mt-1">
            Gérez les utilisateurs, les rôles et les accès de la plateforme
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Utilisateurs totaux</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? '-' : stats.totalUsers}</div>
              <p className="text-xs text-muted-foreground">Comptes enregistrés</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Administrateurs</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{isLoading ? '-' : stats.admins}</div>
              <p className="text-xs text-muted-foreground">Avec accès complet</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Activité</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">Active</div>
              <p className="text-xs text-muted-foreground">Système opérationnel</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Actions rapides</CardTitle>
            <CardDescription>Accédez rapidement aux fonctionnalités d'administration</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/admin/users">
                <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center gap-2">
                  <Users className="h-6 w-6" />
                  <span>Gérer les utilisateurs</span>
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="outline" className="w-full h-20 flex flex-col items-center justify-center gap-2">
                  <Settings className="h-6 w-6" />
                  <span>Paramètres</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Role Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Répartition des rôles</CardTitle>
            <CardDescription>Distribution des utilisateurs par rôle</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { role: 'admin', label: 'Administrateur', color: 'bg-destructive' },
                { role: 'raf', label: 'RAF (Finance + RH)', color: 'bg-primary' },
                { role: 'management', label: 'Direction', color: 'bg-blue-500' },
                { role: 'program', label: 'Programme', color: 'bg-green-500' },
                { role: 'field', label: 'Terrain', color: 'bg-yellow-500' },
                { role: 'auditor', label: 'Auditeur', color: 'bg-purple-500' },
              ].map(({ role, label, color }) => {
                const count = users.filter((u) => u.role === role).length;
                const percentage = users.length > 0 ? (count / users.length) * 100 : 0;
                return (
                  <div key={role} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{label}</span>
                      <span className="text-muted-foreground">{count} utilisateur(s)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full ${color} transition-all`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
