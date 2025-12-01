"use server";

import { RegisterInput, registerSchema } from "@/lib/validation";
import { generateOtpCode } from "@/utils/helpers";
import { createClient } from "@/utils/supabase/server";
import z from "zod";

export async function signUpNewUser(formData: RegisterInput) {
  const supabase = createClient();

  const form = {
    email: formData.email,
    name: formData.name,
    password: formData.password,
    confirmPassword: formData.confirmPassword
  };

  const parsed = registerSchema.safeParse(form);

  if (!parsed.success) {
    return { error: z.treeifyError(parsed.error).properties };
  }

  const { email, password, name } = parsed.data;

  const otp = generateOtpCode();

  const { error } = await (await supabase).auth.signUp({
    email,
    password,

    options: {
      emailRedirectTo: '/login',
      data: {
        name,
        verified_code: otp
      }
    },
  });

  if (error) {
    return { supabaseError: error.message };
  }

  return { success: true, otp }
}