-- Create is_admin() function
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT public.has_role(auth.uid(), 'admin')
$$;

-- Create function for admin-only operations (user management, role assignment)
CREATE OR REPLACE FUNCTION public.can_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT public.is_admin()
$$;

-- Update can_read to include admin
CREATE OR REPLACE FUNCTION public.can_read()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT public.is_admin() OR public.is_raf() OR public.is_management() OR public.is_program() OR public.is_field() OR public.is_auditor()
$$;

-- Update can_manage to include admin (for HR/Finance operations)
CREATE OR REPLACE FUNCTION public.can_manage()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO 'public'
AS $$
  SELECT public.is_admin() OR public.is_raf() OR public.is_management()
$$;

-- Update RLS policy for user_roles to be admin-only
DROP POLICY IF EXISTS "RAF and Management can manage roles" ON public.user_roles;
CREATE POLICY "Admin can manage roles"
ON public.user_roles
FOR ALL
TO authenticated
USING (public.can_admin())
WITH CHECK (public.can_admin());

-- Update profiles policies for admin
DROP POLICY IF EXISTS "RAF and Management can delete profiles" ON public.profiles;
CREATE POLICY "Admin can delete profiles"
ON public.profiles
FOR DELETE
TO authenticated
USING (public.can_admin());