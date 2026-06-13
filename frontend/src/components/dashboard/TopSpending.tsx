import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CategoryTotal } from '@/types';
import { formatCurrency } from '@/lib/utils';
import DynamicIcon from '../shared/DynamicIcon';

interface TopSpendingProps {
  data: CategoryTotal[];
}

export default function TopSpending({ data }: TopSpendingProps) {
  const totalExpense = data.reduce((sum, item) => sum + item.total, 0);

  return (
    <Card className="border-none shadow-sm h-full">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Top Spending</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {data.length > 0 ? (
            data.map((item, index) => {
              const percentage = totalExpense > 0 ? (item.total / totalExpense) * 100 : 0;
              return (
                <div key={`${item.categoryId}-${index}`} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div 
                        className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-muted"
                        style={{ color: item.color || '#2C5F8A' }}
                      >
                        <DynamicIcon name={item.icon} className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-sm font-medium text-text-primary">{item.categoryName}</span>
                    </div>
                    <span className="text-sm font-bold tabular-nums text-text-primary">
                      {formatCurrency(item.total)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                    <div 
                      className="h-full transition-all duration-500" 
                      style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: item.color || '#2C5F8A' 
                      }}
                    />
                  </div>
                  <div className="flex justify-end">
                    <span className="text-[10px] text-text-muted">{percentage.toFixed(1)}% of total</span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex h-40 items-center justify-center text-sm text-text-muted italic">
              No spending data available
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
