import {
  HiOutlineUserCircle,
  HiOutlineHeart,
  HiOutlineCog6Tooth,
} from "react-icons/hi2";

const ROLES = [
  { icon: <HiOutlineHeart className="w-[18px] h-[18px]" />, label: "Doctors" },
  { icon: <HiOutlineUserCircle className="w-[18px] h-[18px]" />, label: "Patients" },
  { icon: <HiOutlineCog6Tooth className="w-[18px] h-[18px]" />, label: "Admins" },
] as const;

/**
 * "Secure access for:" role hint chips — Doctors, Patients, Admins.
 */
export function RoleHints() {
  return (
    <div className="mt-8 pt-6 border-t border-brand-outline/30 text-center">
      <p className="text-sm text-brand-muted mb-4">Secure access for:</p>
      <div className="flex justify-center gap-6">
        {ROLES.map((role) => (
          <div
            key={role.label}
            className="flex flex-col items-center gap-1 group cursor-help"
          >
            <div className="w-8 h-8 rounded-full bg-brand-surface flex items-center justify-center group-hover:bg-brand-soft-green transition-colors text-brand-muted">
              {role.icon}
            </div>
            <span className="text-[0.75rem] leading-[1.4] tracking-[0.05em] font-bold uppercase text-brand-muted group-hover:text-brand-primary transition-colors">
              {role.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
