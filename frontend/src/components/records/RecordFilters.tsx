import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';
import { TransactionType } from '@/types';
import { cn } from '@/lib/utils';

interface RecordFiltersProps {
  type: TransactionType | 'ALL';
  setType: (type: TransactionType | 'ALL') => void;
  search: string;
  setSearch: (search: string) => void;
  startDate: string;
  setStartDate: (date: string) => void;
  endDate: string;
  setEndDate: (date: string) => void;
  onClear: () => void;
}

export default function RecordFilters({
  type,
  setType,
  search,
  setSearch,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  onClear,
}: RecordFiltersProps) {
  const types: (TransactionType | 'ALL')[] = ['ALL', 'INCOME', 'EXPENSE', 'TRANSFER'];

  return (
    <div className="flex flex-col gap-4 bg-surface p-4 rounded-xl border border-border md:flex-row md:items-center">
      <div className="flex-1">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
          <Input
            placeholder="Search description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex p-1 bg-surface-muted rounded-lg">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                type === t 
                  ? "bg-surface text-primary shadow-sm" 
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              {t.charAt(0) + t.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-[140px] h-9 text-xs"
          />
          <span className="text-text-muted">to</span>
          <Input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-[140px] h-9 text-xs"
          />
        </div>

        <Button variant="ghost" size="icon" onClick={onClear} className="text-text-muted hover:text-danger">
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
