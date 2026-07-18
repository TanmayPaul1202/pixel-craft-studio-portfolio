-- Add DELETE policy so users can delete their own profile (GDPR / right to erasure)
CREATE POLICY "Users can delete their own profile"
ON public.profiles
FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Document why handle_new_user must run as SECURITY DEFINER
COMMENT ON FUNCTION public.handle_new_user() IS
'SECURITY DEFINER is required because this trigger runs on auth.users inserts where auth.uid() is not yet set. The function is safe: search_path is pinned to public, it only inserts a row for NEW.id (the just-created user), and it uses parameterized values only. Do not modify without a security review.';