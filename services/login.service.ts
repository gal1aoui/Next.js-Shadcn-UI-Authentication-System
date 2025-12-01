import { LoginInput, loginSchema } from "@/lib/validation";
import { createClient } from "@/utils/supabase/client";
import z from "zod";

const supabase = createClient();

export async function signInWithEmail(formData: LoginInput) {
  const form = {
    email: formData.email,
    password: formData.password,
  };

  const parsed = loginSchema.safeParse(form);

  if (!parsed.success) {
    return { error: z.treeifyError(parsed.error).properties };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: formData.email,
    password: formData.password,
  });

  if (error) {
    return { supabaseError: error.message };
  }

  return { user: data.user.user_metadata }
}