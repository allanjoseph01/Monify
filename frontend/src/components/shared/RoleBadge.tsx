import { Badge } from "@/components/ui/badge";
import { RoleCode } from "@/types";
import { cn } from "@/lib/utils";

interface RoleBadgeProps {
  role: RoleCode;
  className?: string;
}

const roleConfig: Record<RoleCode, { label: string; className: string }> = {
  ADMIN: { label: 'Admin', className: 'bg-danger/10 text-danger border-danger/20' },
  USER: { label: 'User', className: 'bg-success/10 text-success border-success/20' },
};

export default function RoleBadge({ role, className }: RoleBadgeProps) {
  const config = roleConfig[role] || roleConfig.USER;
  
  return (
    <Badge variant="outline" className={cn("font-medium", config.className, className)}>
      {config.label}
    </Badge>
  );
}
