import {
  HiOutlineUser,
  HiOutlineUserGroup,
  HiOutlineUsers,
} from "react-icons/hi2";

const ROLES = [
  { icon: <HiOutlineUser className="h-[18px] w-[18px]" />, label: "Patient" },
  { icon: <HiOutlineUserGroup className="h-[18px] w-[18px]" />, label: "Doctor" },
  { icon: <HiOutlineUsers className="h-[18px] w-[18px]" />, label: "Admin" },
] as const;

export function RoleHints() {
  return (
    <div className="mt-8">
      <p className="mb-3 text-sm font-black text-[var(--text-primary)]">Log in as:</p>
      <div className="grid grid-cols-3 gap-3">
        {ROLES.map((role) => (
          <button
            type="button"
            key={role.label}
            className="flex min-h-[42px] items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-3 text-sm font-bold text-[var(--text-primary)] shadow-sm transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10 sm:text-base"
          >
            {role.icon}
            <span>{role.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
