import logoFodde from '@/assets/logo-fodde.png';

interface PrintHeaderProps {
  title?: string;
  subtitle?: string;
}

export const PrintHeader = ({ title, subtitle }: PrintHeaderProps) => {
  const currentDate = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="print-header hidden print:flex items-center justify-between border-b-2 border-primary pb-4 mb-6">
      <div className="flex items-center gap-4">
        <img src={logoFodde} alt="Logo ONG FODDE" className="w-16 h-16 object-contain" />
        <div>
          <h1 className="text-xl font-bold text-accent">ONG FODDE</h1>
          <p className="text-sm text-primary font-medium">Gestion Institutionnelle & Audit</p>
        </div>
      </div>
      <div className="text-right">
        {title && <h2 className="text-lg font-semibold text-accent">{title}</h2>}
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        <p className="text-xs text-muted-foreground mt-1">Généré le {currentDate}</p>
      </div>
    </div>
  );
};
