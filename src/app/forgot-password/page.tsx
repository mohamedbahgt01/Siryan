import type { Metadata } from "next";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";

export const metadata: Metadata = {
  title: "Siryan - Reset Password",
  description:
    "Reset your Siryan Healthcare account password. Enter your email or phone number to receive a secure reset code.",
};

export default function ForgotPasswordRoute() {
  return <ForgotPasswordPage />;
}
