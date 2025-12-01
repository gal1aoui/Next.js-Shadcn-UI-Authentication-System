import { routes } from "@/app/routes";
import { LoginInput } from "@/lib/validation";
import { signInWithEmail } from "@/services/login.service";
import { redirect } from "next/navigation";

export async function loginAction(formData: LoginInput) {
  const { error, supabaseError } = await signInWithEmail(formData);

  if (error || supabaseError) {
    return error ? { error } : { supabaseError };
  }

  redirect(routes.dashboard.home);
}
