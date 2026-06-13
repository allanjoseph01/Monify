'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Minus, LineChart } from 'lucide-react';
import api from '@/lib/api';
import { ForecastResponse } from '@/types';
import ForecastChart from '@/components/ai/ForecastChart';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';
import { formatCurrency, cn, getErrorMessage } from '@/lib/utils';
import { toast } from 'sonner';

export default function ForecastPage() {
  const [data, setData] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchForecast = async () => {
      setLoading(true);
      try {
        const res = await api.get('/ai/forecast');
        setData(res.data);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Spending Forecast</h2>
        <p className="text-sm text-text-secondary">Predicted spending for {data?.forecast_month || 'next month'}</p>
      </div>

      {loading ? (
        <div className="space-y-8">
          <div className="mx-auto w-full max-w-sm text-center">
            <LoadingSkeleton type="card" />
          </div>
          <LoadingSkeleton type="chart" />
        </div>
      ) : data ? (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Hero Number */}
          <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-surface border border-border shadow-sm">
            <span className="text-sm font-semibold text-text-secondary uppercase tracking-widest mb-2">Estimated Next Month's Total</span>
            <span className="text-5xl font-extrabold text-primary tabular-nums">
              {formatCurrency(data.total_predicted_expense)}
            </span>
          </div>

          <ForecastChart data={data.by_category} />

          {/* Category List */}
          <div className="rounded-xl border border-border bg-surface overflow-hidden">
            <div className="grid grid-cols-4 gap-4 p-4 bg-surface-muted text-xs font-bold text-text-muted uppercase tracking-wider">
              <span>Category</span>
              <span className="text-right">Last Month</span>
              <span className="text-right">Predicted</span>
              <span className="text-right">Trend</span>
            </div>
            <div className="divide-y divide-border">
              {data.by_category.map((item) => (
                <div key={item.category_id} className="grid grid-cols-4 gap-4 p-4 items-center">
                  <span className="font-bold text-text-primary">{item.category_name}</span>
                  <span className="text-right text-text-secondary tabular-nums">{formatCurrency(item.last_month_actual)}</span>
                  <span className="text-right font-bold text-text-primary tabular-nums">{formatCurrency(item.predicted_amount)}</span>
                  <div className="flex justify-end">
                    {item.trend === 'increasing' ? (
                      <div className="flex items-center gap-1 text-danger font-medium text-xs">
                        <TrendingUp className="h-3 w-3" /> Increasing
                      </div>
                    ) : item.trend === 'decreasing' ? (
                      <div className="flex items-center gap-1 text-success font-medium text-xs">
                        <TrendingDown className="h-3 w-3" /> Decreasing
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-text-muted font-medium text-xs">
                        <Minus className="h-3 w-3" /> Stable
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={LineChart}
          title="No forecast available"
          description="We need more transaction history to generate an accurate forecast for you."
        />
      )}
    </div>
  );
}
