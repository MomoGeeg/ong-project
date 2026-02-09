import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle, Globe, Lock, Mail, Leaf } from 'lucide-react';
import logoFodde from '@/assets/logo-fodde.png';
import loginBg from '@/assets/login-bg.jpg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Veuillez saisir votre email et mot de passe');
      return;
    }
    const success = await login(email, password);
    if (!success) {
      setError('Email ou mot de passe incorrect');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative"
      style={{
        backgroundImage: `url(${loginBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/40" />
      <div className="w-full max-w-md relative z-10 animate-enter">
        {/* Carte formulaire */}
        <div className="rounded-2xl shadow-2xl overflow-hidden border border-white/10" style={{ background: 'linear-gradient(145deg, hsla(210, 50%, 12%, 0.88), hsla(145, 30%, 18%, 0.85))' }}>
          <div className="p-8 md:p-10">
            {/* Logo + Titre */}
            <div className="flex flex-col items-center mb-8 animate-fade-in" style={{ animationDelay: '0.15s', animationFillMode: 'backwards' }}>
              <img 
                src={logoFodde} 
                alt="Logo ONG FODDE" 
                className="w-20 h-20 object-contain mb-4 animate-scale-in" style={{ animationDelay: '0.3s', animationFillMode: 'backwards' }}
              />
              <h1 className="text-2xl font-bold text-white tracking-wide">
                ONG FODDE
              </h1>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Leaf className="w-6 h-4 text-primary" />
                <p className="text-primary text-sm font-medium tracking-wide whitespace-nowrap">
                  Forum pour un Développement Durable Endogène
                </p>
                <Leaf className="w-6 h-4 text-primary" />
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/20 border border-destructive/30 text-destructive-foreground text-sm animate-fade-in">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="login-email" className="block text-xs font-semibold text-white/70 uppercase tracking-widest">
                  Adresse Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="admin@ongfodde.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-12 bg-white/10 border-white/15 text-white placeholder:text-white/30 text-base rounded-xl focus:border-primary focus:ring-primary/30"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Mot de passe */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label htmlFor="login-password" className="block text-xs font-semibold text-white/70 uppercase tracking-widest">
                    Mot de passe
                  </label>
                  <button type="button" className="text-xs text-primary/80 hover:text-primary font-medium hover:underline">
                    Mot de passe oublié ?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-12 h-12 bg-white/10 border-white/15 text-white placeholder:text-white/30 text-base rounded-xl focus:border-primary focus:ring-primary/30"
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {/* Bouton */}
              <Button 
                type="submit" 
                className="w-full h-12 font-bold text-base uppercase tracking-wide mt-2 rounded-xl shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="animate-pulse">Connexion en cours...</span>
                ) : (
                  'Se connecter'
                )}
              </Button>
            </form>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-center gap-2 py-4 border-t border-white/10 bg-black/10">
            <Globe className="w-3.5 h-3.5 text-white/40" />
            <span className="text-xs text-white/40 uppercase tracking-widest font-medium">
              Accès sécurisé • Serveur Global
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;