import { cn } from "@/lib/utils";

interface AuthCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Glassmorphic card wrapper for auth forms.
 * Translucent white background, backdrop blur, soft teal shadow.
 */
export function AuthCard({ children, className }: AuthCardProps) {
  return (
    <div
      className={cn(
        "bg-white/70 backdrop-blur-xl border border-white/80 rounded-xl p-8 w-full shadow-[0_4px_24px_-2px_rgba(0,64,64,0.05)]",
        className
      )}
    >
      {children}
    </div>
  );
}
