'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import { 
  DashboardSummary, 
  TrendDataPoint, 
  CategoryTotal 
} from '@/types';
import { getErrorMessage } from '@/lib/utils';
import SummaryCards from '@/components/dashboard/SummaryCards';
import TrendChart from '@/components/dashboard/TrendChart';
import TopSpending from '@/components/dashboard/TopSpending';
import CategoryBreakdown from '@/components/dashboard/CategoryBreakdown';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import { toast } from 'sonner';

export default function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [trends, setTrends] = useState<TrendDataPoint[]>([]);
  const [categoryTotals, setCategoryTotals] = useState<CategoryTotal[]>([]);
  const [topSpending, setTopSpending] = useState<CategoryTotal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [summaryRes, trendsRes, categoriesRes, topSpendingRes] = await Promise.all([
          api.get('/dashboard/summary'),
          api.get('/dashboard/trends'),
          api.get('/dashboard/category-totals'),
          api.get('/dashboard/top-spending?limit=5'),
        ]);

        setSummary(summaryRes.data);
        setTrends(trendsRes.data);
        setCategoryTotals(categoriesRes.data);
        setTopSpending(topSpendingRes.data);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <LoadingSkeleton type="card" />
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LoadingSkeleton type="chart" />
          </div>
          <div>
            <LoadingSkeleton type="chart" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {summary && <SummaryCards data={summary} />}

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <TrendChart data={trends} />
        </div>
        <div>
          <TopSpending data={topSpending} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-1">
        <CategoryBreakdown data={categoryTotals} />
      </div>
    </div>
  );
}
