"use server";

import { routes } from "@/app/routes";
import WelcomeEmail from "../../../components/emails/WelcomeEmail";
import { RegisterInput } from "@/lib/validation";
import { signUpNewUser } from "@/services/register.service";
import { redirect } from "next/navigation";
import { sendEmail } from "@/services/mailer.service";

export async function registerAction(formData: RegisterInput) {
  const { supabaseError, error, success, otp } = await signUpNewUser(formData);

  if (supabaseError || error) {
    return supabaseError ? {serverError: supabaseError} : {error};
  }

  const mailer = await sendEmail({
    to: formData.email,
    subject: "Welcome to the Platform 🎉",
    react: WelcomeEmail({ name: formData.name, verificationCode: otp! }),
  });

  if (mailer.error) {
    return { serverError: mailer.error };
  }

  redirect(routes.dashboard.home);
}
