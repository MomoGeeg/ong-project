import { Button } from '@/components/ui/button';
import { ShieldX } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const Unauthorized = () => {
  const { getDashboardPath } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
          <ShieldX className="w-8 h-8 text-destructive" />
        </div>
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Accès refusé
        </h1>
        <p className="text-muted-foreground mb-6 max-w-md">
          Vous n'avez pas la permission d'accéder à cette page. Veuillez contacter
          votre administrateur si vous pensez qu'il s'agit d'une erreur.
        </p>
        <Button asChild>
          <Link to={getDashboardPath()}>Aller au tableau de bord</Link>
        </Button>
      </div>
    </div>
  );
};

export default Unauthorized;
