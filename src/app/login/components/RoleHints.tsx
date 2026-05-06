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
      <p className="mb-3 text-sm font-black text-[#17283A]">Log in as:</p>
      <div className="grid grid-cols-3 gap-3">
        {ROLES.map((role) => (
          <button
            type="button"
            key={role.label}
            className="flex min-h-[42px] items-center justify-center gap-2 rounded-2xl border border-[#E8E2D8] bg-white/75 px-3 text-sm font-bold text-[#17283A] shadow-sm transition-colors hover:border-[#00A6A6]/50 hover:text-[#00A6A6] focus:outline-none focus:ring-4 focus:ring-[#00A6A6]/10 sm:text-base"
          >
            {role.icon}
            <span>{role.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
