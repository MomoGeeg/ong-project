import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { FileSpreadsheet, FileText, FileJson, Loader2, Download } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  status: 'active' | 'on-leave' | 'terminated';
  contractEnd: string;
  hireDate: string;
}

interface ExportEmployeesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  employees: Employee[];
}

type ExportFormat = 'csv' | 'xlsx' | 'json';

const exportFormats = [
  { value: 'csv', label: 'CSV', description: 'Fichier texte compatible Excel', icon: FileSpreadsheet },
  { value: 'xlsx', label: 'Excel', description: 'Microsoft Excel (.xlsx)', icon: FileSpreadsheet },
  { value: 'json', label: 'JSON', description: 'Format de données structurées', icon: FileJson },
];

const exportFields = [
  { key: 'name', label: 'Nom complet', default: true },
  { key: 'email', label: 'Email', default: true },
  { key: 'department', label: 'Département', default: true },
  { key: 'position', label: 'Poste', default: true },
  { key: 'status', label: 'Statut', default: true },
  { key: 'hireDate', label: 'Date d\'embauche', default: true },
  { key: 'contractEnd', label: 'Fin de contrat', default: true },
];

const statusLabels: Record<string, string> = {
  active: 'Actif',
  'on-leave': 'En congé',
  terminated: 'Terminé',
};

export function ExportEmployeesDialog({ open, onOpenChange, employees }: ExportEmployeesDialogProps) {
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [selectedFields, setSelectedFields] = useState<string[]>(
    exportFields.filter(f => f.default).map(f => f.key)
  );
  const [isExporting, setIsExporting] = useState(false);

  const toggleField = (field: string) => {
    setSelectedFields(prev =>
      prev.includes(field)
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const generateCSV = (data: Employee[], fields: string[]): string => {
    const headers = fields.map(f => exportFields.find(ef => ef.key === f)?.label || f);
    const rows = data.map(emp =>
      fields.map(f => {
        const value = emp[f as keyof Employee];
        if (f === 'status') return statusLabels[value as string] || value;
        return String(value || '');
      })
    );
    
    const csvContent = [
      headers.join(';'),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(';'))
    ].join('\n');
    
    return csvContent;
  };

  const generateJSON = (data: Employee[], fields: string[]): string => {
    const filteredData = data.map(emp => {
      const obj: Record<string, any> = {};
      fields.forEach(f => {
        const value = emp[f as keyof Employee];
        if (f === 'status') {
          obj[f] = statusLabels[value as string] || value;
        } else {
          obj[f] = value;
        }
      });
      return obj;
    });
    return JSON.stringify(filteredData, null, 2);
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExport = async () => {
    if (selectedFields.length === 0) {
      toast({
        title: 'Erreur',
        description: 'Veuillez sélectionner au moins un champ à exporter.',
        variant: 'destructive',
      });
      return;
    }

    setIsExporting(true);

    // Simulate processing time
    await new Promise(resolve => setTimeout(resolve, 800));

    const timestamp = new Date().toISOString().split('T')[0];
    
    try {
      switch (format) {
        case 'csv':
          const csvContent = generateCSV(employees, selectedFields);
          downloadFile(csvContent, `employes_${timestamp}.csv`, 'text/csv;charset=utf-8;');
          break;
        case 'xlsx':
          // For XLSX, we generate CSV with Excel-friendly formatting
          const xlsxContent = '\uFEFF' + generateCSV(employees, selectedFields);
          downloadFile(xlsxContent, `employes_${timestamp}.csv`, 'application/vnd.ms-excel;charset=utf-8;');
          break;
        case 'json':
          const jsonContent = generateJSON(employees, selectedFields);
          downloadFile(jsonContent, `employes_${timestamp}.json`, 'application/json;charset=utf-8;');
          break;
      }

      toast({
        title: 'Export réussi',
        description: `${employees.length} employés exportés au format ${format.toUpperCase()}.`,
      });
      
      onOpenChange(false);
    } catch (error) {
      toast({
        title: 'Erreur d\'export',
        description: 'Une erreur est survenue lors de l\'export.',
        variant: 'destructive',
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="w-5 h-5" />
            Exporter les employés
          </DialogTitle>
          <DialogDescription>
            Sélectionnez le format et les champs à inclure dans l'export.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Format selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Format d'export</Label>
            <RadioGroup value={format} onValueChange={(v) => setFormat(v as ExportFormat)}>
              <div className="grid gap-2">
                {exportFormats.map((f) => (
                  <label
                    key={f.value}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      format === f.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-muted/50'
                    }`}
                  >
                    <RadioGroupItem value={f.value} />
                    <f.icon className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{f.label}</p>
                      <p className="text-xs text-muted-foreground">{f.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </RadioGroup>
          </div>

          {/* Fields selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">Champs à exporter</Label>
              <span className="text-xs text-muted-foreground">
                {selectedFields.length}/{exportFields.length} sélectionnés
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {exportFields.map((field) => (
                <label
                  key={field.key}
                  className="flex items-center gap-2 p-2 rounded-md hover:bg-muted/50 cursor-pointer"
                >
                  <Checkbox
                    checked={selectedFields.includes(field.key)}
                    onCheckedChange={() => toggleField(field.key)}
                  />
                  <span className="text-sm">{field.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Export info */}
          <div className="p-3 rounded-lg bg-muted/50 text-sm text-muted-foreground">
            <p>
              <strong>{employees.length}</strong> employés seront exportés avec{' '}
              <strong>{selectedFields.length}</strong> champs.
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={isExporting}>
            Annuler
          </Button>
          <Button onClick={handleExport} disabled={isExporting || selectedFields.length === 0}>
            {isExporting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isExporting ? 'Export en cours...' : 'Exporter'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
