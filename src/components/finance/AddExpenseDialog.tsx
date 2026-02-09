import { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Plus, Loader2, Upload, X, FileText } from 'lucide-react';
import { useCreateExpense } from '@/hooks/useExpenses';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const categories = [
  'Voyage', 'Bureau', 'Formation', 'Événements',
  'Maintenance', 'Communication', 'Transport', 'Restauration', 'Autre',
];

const currencies = ['EUR', 'XOF', 'USD'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

export const AddExpenseDialog = () => {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const createExpense = useCreateExpense();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    description: '',
    category: '',
    amount: '',
    currency: 'EUR',
    project: '',
    notes: '',
  });
  const [file, setFile] = useState<File | null>(null);

  const resetForm = () => {
    setForm({ description: '', category: '', amount: '', currency: 'EUR', project: '', notes: '' });
    setFile(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    if (!ACCEPTED_TYPES.includes(selected.type)) {
      toast.error('Format non supporté. Utilisez PDF, JPG ou PNG.');
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      toast.error('Le fichier ne doit pas dépasser 10 MB.');
      return;
    }
    setFile(selected);
  };

  const uploadFile = async (): Promise<string | undefined> => {
    if (!file || !user) return undefined;
    const ext = file.name.split('.').pop();
    const path = `${user.id}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from('expense-receipts').upload(path, file);
    if (error) throw error;
    const { data: urlData } = supabase.storage.from('expense-receipts').getPublicUrl(path);
    return urlData.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.description || !form.category || !form.amount || !user) return;
    const amount = parseFloat(form.amount);
    if (isNaN(amount) || amount <= 0) return;

    setUploading(true);
    try {
      let receiptUrl: string | undefined;
      if (file) {
        receiptUrl = await uploadFile();
      }

      createExpense.mutate(
        {
          description: form.description.trim().slice(0, 200),
          category: form.category,
          amount,
          currency: form.currency,
          submitted_by: user.id,
          has_receipt: !!file,
          receipt_url: receiptUrl,
          project: form.project.trim().slice(0, 100) || undefined,
          notes: form.notes.trim().slice(0, 500) || undefined,
        },
        {
          onSuccess: () => {
            setOpen(false);
            resetForm();
          },
        }
      );
    } catch {
      toast.error("Erreur lors du téléversement du fichier");
    } finally {
      setUploading(false);
    }
  };

  const isPending = createExpense.isPending || uploading;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Soumettre une dépense
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Soumettre une dépense</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Input
              id="description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Description de la dépense"
              required
              maxLength={200}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Catégorie *</Label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Devise</Label>
              <Select value={form.currency} onValueChange={(v) => setForm({ ...form, currency: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {currencies.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Montant *</Label>
              <Input
                id="amount" type="number" min="0.01" step="0.01"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="0.00" required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project">Projet</Label>
              <Input
                id="project"
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                placeholder="Nom du projet" maxLength={100}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Notes additionnelles..." maxLength={500} rows={3}
            />
          </div>

          {/* File upload */}
          <div className="space-y-2">
            <Label>Document justificatif</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.webp"
              className="hidden"
              onChange={handleFileChange}
            />
            {file ? (
              <div className="flex items-center gap-3 p-3 border border-border rounded-lg bg-muted/50">
                <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(0)} KB</p>
                </div>
                <Button type="button" variant="ghost" size="icon" onClick={() => setFile(null)}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div
                className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:bg-muted/50 cursor-pointer transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-1" />
                <p className="text-sm text-muted-foreground">Cliquez pour ajouter un justificatif</p>
                <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG (max. 10 MB)</p>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Annuler</Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Soumettre
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
