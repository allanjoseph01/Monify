import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { FinancialRecord } from "@/types";
import { formatDate, cn } from "@/lib/utils";
import AmountBadge from "../shared/AmountBadge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit2, Trash2 } from "lucide-react";
import { useAuthStore } from "@/store/authStore";
import DynamicIcon from "../shared/DynamicIcon";

interface RecordsTableProps {
  records: FinancialRecord[];
  onEdit: (record: FinancialRecord) => void;
  onDelete: (id: string) => void;
}

export default function RecordsTable({ records, onEdit, onDelete }: RecordsTableProps) {
  const { user } = useAuthStore();
  const isAdmin = user?.roles.some(r => r.code === 'ADMIN');

  return (
    <div className="rounded-xl border border-border bg-surface overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-surface-muted hover:bg-surface-muted">
            <TableHead className="w-[150px]">Date</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => {
            const isOwner = record.createdBy?.id === user?.id;
            const canManage = isAdmin || isOwner;

            return (
              <TableRow key={record.id} className="group transition-colors hover:bg-surface-muted/50">
                <TableCell className="font-medium text-text-secondary tabular-nums">
                  {formatDate(record.date)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-semibold text-text-primary">{record.description}</span>
                    {record.notes && <span className="text-xs text-text-muted italic">{record.notes}</span>}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <DynamicIcon 
                      name={record.category?.icon} 
                      className="h-4 w-4" 
                      style={{ color: record.category?.color || '#5B8FA8' }} 
                    />
                    <span className="text-sm">{record.category?.name || 'Uncategorized'}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={cn(
                      "font-medium",
                      record.type === 'INCOME' ? "bg-success-light text-income border-success/20" :
                      record.type === 'EXPENSE' ? "bg-danger-light text-expense border-danger/20" :
                      "bg-accent-light text-primary border-primary/20"
                    )}
                  >
                    {record.type}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <AmountBadge amount={record.amount} type={record.type} className="text-sm font-bold" />
                </TableCell>
                <TableCell className="text-right">
                  {canManage && (
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-text-secondary hover:text-primary hover:bg-accent-light"
                        onClick={() => onEdit(record)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-text-secondary hover:text-danger hover:bg-danger-light"
                        onClick={() => onDelete(record.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
