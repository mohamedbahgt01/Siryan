import type { Metadata } from "next";
import { RegisterPage } from "./components/RegisterPage";

export const metadata: Metadata = {
  title: "Create your Account - Siryan Healthcare",
  description:
    "Create your Siryan Healthcare account to access a secure, intuitive platform for managing medical workflows and patient care.",
};

export default function Page() {
  return <RegisterPage />;
}
