'use client';

import { useEffect, useState } from 'react';
import { Lightbulb, ShieldCheck, PieChart, AlertCircle, HeartPulse } from 'lucide-react';
import api from '@/lib/api';
import { HealthScoreResponse } from '@/types';
import HealthScoreGauge from '@/components/ai/HealthScoreGauge';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';
import { toast } from 'sonner';
import { getErrorMessage, cn } from '@/lib/utils';

export default function HealthScorePage() {
  const [data, setData] = useState<HealthScoreResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHealthScore = async () => {
      setLoading(true);
      try {
        const res = await api.get('/ai/health-score');
        setData(res.data);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchHealthScore();
  }, []);

  if (loading) {
    return (
      <div className="space-y-12 py-8">
        <div className="mx-auto h-64 w-64">
          <LoadingSkeleton type="chart" />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map(i => <LoadingSkeleton key={i} type="card" />)}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <EmptyState
        icon={HeartPulse}
        title="No score available"
        description="Add more transactions to calculate your financial health score."
      />
    );
  }

  const breakdown = [
    {
      name: 'Savings Rate',
      score: data.breakdown.savings_rate,
      max: 40,
      icon: ShieldCheck,
      desc: 'How much of your income you are saving.',
      color: 'bg-primary'
    },
    {
      name: 'Spending Consistency',
      score: data.breakdown.spending_consistency,
      max: 25,
      icon: PieChart,
      desc: 'Predictability of your monthly expenses.',
      color: 'bg-accent'
    },
    {
      name: 'Anomaly Penalty',
      score: data.breakdown.anomaly_penalty,
      max: 20,
      icon: AlertCircle,
      desc: 'Impact of unusual spending patterns.',
      color: 'bg-danger'
    },
    {
      name: 'Category Diversity',
      score: data.breakdown.category_diversity,
      max: 15,
      icon: PieChart,
      desc: 'Balance of spending across categories.',
      color: 'bg-success'
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Top Section */}
      <div className="flex flex-col items-center justify-center space-y-8">
        <HealthScoreGauge data={data} />
        
        <div className="max-w-2xl rounded-2xl bg-accent-light p-6 border border-primary/10 flex gap-4 items-start">
          <div className="p-2 rounded-lg bg-white/50 text-primary">
            <Lightbulb className="h-5 w-5" />
          </div>
          <p className="text-primary font-medium leading-relaxed">
            {data.insight}
          </p>
        </div>
      </div>

      {/* Breakdown Grid */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-text-primary px-1">Score Breakdown</h3>
        <div className="grid gap-6 md:grid-cols-2">
          {breakdown.map((item) => (
            <div key={item.name} className="bg-surface rounded-xl p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-surface-muted text-text-secondary">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-text-primary">{item.name}</span>
                </div>
                <span className="text-sm font-bold text-text-primary">
                  {item.score} <span className="text-text-muted font-normal">/ {item.max}</span>
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-surface-muted overflow-hidden mb-3">
                <div 
                  className={cn("h-full transition-all duration-1000", item.color)} 
                  style={{ width: `${(item.score / item.max) * 100}%` }}
                />
              </div>
              <p className="text-xs text-text-secondary">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
