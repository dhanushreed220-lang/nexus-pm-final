import Image from "next/image";
import { getInitials } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  name: string;
  size?: number;
  className?: string;
  showStatus?: boolean;
  status?: "active" | "away" | "offline";
}

const statusColors = {
  active: "bg-emerald-400",
  away: "bg-amber-400",
  offline: "bg-gray-300",
};

export default function Avatar({ src, name, size = 32, className, showStatus, status }: AvatarProps) {
  const initials = getInitials(name);
  const colors = [
    "from-violet-500 to-purple-600",
    "from-blue-500 to-cyan-500",
    "from-emerald-500 to-teal-600",
    "from-amber-500 to-orange-500",
    "from-pink-500 to-rose-500",
  ];
  const colorIndex = name.charCodeAt(0) % colors.length;

  return (
    <div className="relative inline-flex flex-shrink-0" style={{ width: size, height: size }}>
      {src ? (
        <Image
          src={src}
          alt={name}
          width={size}
          height={size}
          className={cn("rounded-full object-cover border border-white/80 shadow-sm", className)}
          style={{ width: size, height: size }}
        />
      ) : (
        <div
          className={cn(
            `rounded-full flex items-center justify-center bg-gradient-to-br ${colors[colorIndex]} text-white font-semibold border border-white shadow-sm`,
            className
          )}
          style={{ width: size, height: size, fontSize: size * 0.35 }}
        >
          {initials}
        </div>
      )}
      {showStatus && status && (
        <span
          className={cn("absolute bottom-0 right-0 rounded-full border-2 border-white", statusColors[status])}
          style={{ width: size * 0.28, height: size * 0.28 }}
        />
      )}
    </div>
  );
}
