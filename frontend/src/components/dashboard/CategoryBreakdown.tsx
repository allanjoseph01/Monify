'use client';

import { useEffect, useState } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Legend, 
  Tooltip 
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CategoryTotal } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface CategoryBreakdownProps {
  data: CategoryTotal[];
}

const DEFAULT_COLORS = ['#2C5F8A', '#5B8FA8', '#2E7D52', '#C0392B', '#B7791F', '#4A5568'];

export default function CategoryBreakdown({ data }: CategoryBreakdownProps) {
  const [isMounted, setIsMounted] = useState(false);
  const totalExpense = data.reduce((sum, item) => sum + item.total, 0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Category Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-[350px] w-full flex-col items-center justify-center bg-slate-50 animate-pulse rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-none shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Category Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-[350px] w-full flex-col items-center justify-center">
          {data.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="total"
                  nameKey="categoryName"
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]} 
                    />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => [`₹ ${Number(value).toLocaleString()}`, 'Total']}
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    borderRadius: '10px', 
                    border: '1px solid #DDE3EA' 
                  }}
                />
                <Legend verticalAlign="bottom" align="center" iconType="circle" />
                
                {/* Center Label */}
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-text-secondary text-xs"
                >
                  Total Expense
                </text>
                <text
                  x="50%"
                  y="58%"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="fill-text-primary text-lg font-bold tabular-nums"
                >
                  {formatCurrency(totalExpense)}
                </text>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-text-muted italic">
              No data to display
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
