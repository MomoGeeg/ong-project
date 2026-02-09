import { useState, useRef, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import { Loader2, Upload, X, FileText } from 'lucide-react';
import { Expense, useUpdateExpense } from '@/hooks/useExpenses';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const categories = [
  'Voyage', 'Bureau', 'Formation', 'Événements',
  'Maintenance', 'Communication', 'Transport', 'Restauration', 'Autre',
];
const currencies = ['EUR', 'XOF', 'USD'];
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];

interface EditExpenseDialogProps {
  expense: Expense;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EditExpenseDialog = ({ expense, open, onOpenChange }: EditExpenseDialogProps) => {
  const { user } = useAuth();
  const updateExpense = useUpdateExpense();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const [form, setForm] = useState({
    description: expense.description,
    category: expense.category,
    amount: String(expense.amount),
    currency: expense.currency,
    project: expense.project || '',
    notes: expense.notes || '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [keepExistingReceipt, setKeepExistingReceipt] = useState(!!expense.receipt_url);

  useEffect(() => {
    setForm({
      description: expense.description,
      category: expense.category,
      amount: String(expense.amount),
      currency: expense.currency,
      project: expense.project || '',
      notes: expense.notes || '',
    });
    setFile(null);
    setKeepExistingReceipt(!!expense.receipt_url);
  }, [expense]);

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
    setKeepExistingReceipt(false);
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
    if (!form.description || !form.category || !form.amount) return;
    const amount = parseFloat(form.amount);
    if (isNaN(amount) || amount <= 0) return;

    setUploading(true);
    try {
      let receiptUrl: string | null | undefined;
      let hasReceipt = keepExistingReceipt;

      if (file) {
        receiptUrl = await uploadFile();
        hasReceipt = true;
      } else if (!keepExistingReceipt) {
        receiptUrl = null;
        hasReceipt = false;
      }

      updateExpense.mutate(
        {
          id: expense.id,
          data: {
            description: form.description.trim().slice(0, 200),
            category: form.category,
            amount,
            currency: form.currency,
            has_receipt: hasReceipt,
            ...(receiptUrl !== undefined && { receipt_url: receiptUrl }),
            project: form.project.trim().slice(0, 100) || null,
            notes: form.notes.trim().slice(0, 500) || null,
          },
        },
        {
          onSuccess: () => onOpenChange(false),
        }
      );
    } catch {
      toast.error("Erreur lors du téléversement du fichier");
    } finally {
      setUploading(false);
    }
  };

  const isPending = updateExpense.isPending || uploading;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Modifier la dépense</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-description">Description *</Label>
            <Input
              id="edit-description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required maxLength={200}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Catégorie *</Label>
              <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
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
              <Label htmlFor="edit-amount">Montant *</Label>
              <Input
                id="edit-amount" type="number" min="0.01" step="0.01"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-project">Projet</Label>
              <Input
                id="edit-project"
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                maxLength={100}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-notes">Notes</Label>
            <Textarea
              id="edit-notes"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              maxLength={500} rows={3}
            />
          </div>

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
                <Button type="button" variant="ghost" size="icon" onClick={() => { setFile(null); setKeepExistingReceipt(!!expense.receipt_url); }}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : keepExistingReceipt && expense.receipt_url ? (
              <div className="flex items-center gap-3 p-3 border border-border rounded-lg bg-muted/50">
                <FileText className="w-5 h-5 text-primary flex-shrink-0" />
                <p className="text-sm flex-1">Justificatif existant</p>
                <Button type="button" variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()}>Remplacer</Button>
                <Button type="button" variant="ghost" size="icon" onClick={() => setKeepExistingReceipt(false)}>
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
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Enregistrer
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
