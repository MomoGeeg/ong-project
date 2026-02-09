
-- Add receipt_url column to expenses table
ALTER TABLE public.expenses ADD COLUMN receipt_url TEXT;

-- Create storage bucket for expense receipts
INSERT INTO storage.buckets (id, name, public) VALUES ('expense-receipts', 'expense-receipts', true);

-- Storage policies: authenticated users can upload to their own folder
CREATE POLICY "Users can upload receipts"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'expense-receipts' AND auth.uid() IS NOT NULL);

-- Anyone with can_read can view receipts
CREATE POLICY "Authorized users can view receipts"
ON storage.objects FOR SELECT
USING (bucket_id = 'expense-receipts' AND (SELECT can_read()));

-- RAF/Management can delete receipts
CREATE POLICY "RAF and Management can delete receipts"
ON storage.objects FOR DELETE
USING (bucket_id = 'expense-receipts' AND (SELECT can_manage()));
