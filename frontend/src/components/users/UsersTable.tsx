import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { User } from "@/types";
import { formatDate } from "@/lib/utils";
import RoleBadge from "../shared/RoleBadge";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2 } from "lucide-react";

interface UsersTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UsersTable({ users, onEdit, onDelete }: UsersTableProps) {
  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-surface-muted hover:bg-surface-muted">
            <TableHead className="w-[80px]">ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Roles</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {(users || []).map((user) => (
            <TableRow key={user.id} className="group transition-colors hover:bg-surface-muted/50">
              <TableCell className="font-medium text-text-muted">#{user.id}</TableCell>
              <TableCell className="font-bold text-text-primary">{user.name}</TableCell>
              <TableCell className="text-text-secondary">{user.email}</TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {user.roles?.map((roleRelation: any) => (
                    <RoleBadge 
                      key={roleRelation.id || roleRelation.role?.code} 
                      role={roleRelation.role?.code || 'USER'} 
                      className="text-[10px]" 
                    />
                  ))}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <div className={`h-2 w-2 rounded-full ${user.status ? 'bg-success' : 'bg-danger'}`} />
                  <span className="text-sm font-medium">
                    {user.status ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-text-secondary tabular-nums">
                {formatDate(user.createdAt)}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-text-secondary hover:text-primary hover:bg-accent-light"
                    onClick={() => onEdit(user)}
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-text-secondary hover:text-danger hover:bg-danger-light"
                    onClick={() => onDelete(user.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
