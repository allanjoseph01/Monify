import { TransactionType } from "@/types";
import { cn, formatCurrency } from "@/lib/utils";

interface AmountBadgeProps {
  amount: number;
  type: TransactionType;
  className?: string;
}

export default function AmountBadge({ amount, type, className }: AmountBadgeProps) {
  const colorClass = 
    type === 'INCOME' ? 'text-income' : 
    type === 'EXPENSE' ? 'text-expense' : 
    'text-primary';

  return (
    <span className={cn("font-medium tabular-nums", colorClass, className)}>
      {type === 'EXPENSE' ? '-' : type === 'INCOME' ? '+' : ''} {formatCurrency(amount)}
    </span>
  );
}
