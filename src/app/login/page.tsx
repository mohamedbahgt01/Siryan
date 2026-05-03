import type { Metadata } from "next";
import { LoginPage } from "./components/LoginPage";

export const metadata: Metadata = {
  title: "Siryan - Login",
  description:
    "Sign in to your Siryan Healthcare portal. Secure access for doctors, patients, and administrators.",
};

export default function LoginRoute() {
  return <LoginPage />;
}
