
-- Create expenses table
CREATE TABLE public.expenses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  amount NUMERIC(12,2) NOT NULL,
  currency TEXT NOT NULL DEFAULT 'EUR',
  submitted_by UUID NOT NULL,
  submitted_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status TEXT NOT NULL DEFAULT 'pending',
  has_receipt BOOLEAN NOT NULL DEFAULT false,
  project TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;

-- Policies: all authenticated roles can read
CREATE POLICY "Authorized roles can view expenses"
ON public.expenses FOR SELECT
USING (can_read());

-- RAF and Management can insert
CREATE POLICY "RAF and Management can insert expenses"
ON public.expenses FOR INSERT
WITH CHECK (can_manage());

-- RAF and Management can update
CREATE POLICY "RAF and Management can update expenses"
ON public.expenses FOR UPDATE
USING (can_manage());

-- RAF and Management can delete
CREATE POLICY "RAF and Management can delete expenses"
ON public.expenses FOR DELETE
USING (can_manage());

-- Trigger for updated_at
CREATE TRIGGER update_expenses_updated_at
BEFORE UPDATE ON public.expenses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();
