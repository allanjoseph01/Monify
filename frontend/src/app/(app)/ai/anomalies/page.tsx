'use client';

import { useEffect, useState } from 'react';
import { Search, CheckCircle2 } from 'lucide-react';
import api from '@/lib/api';
import { AnomalyResponse } from '@/types';
import AnomalyCard from '@/components/ai/AnomalyCard';
import LoadingSkeleton from '@/components/shared/LoadingSkeleton';
import EmptyState from '@/components/shared/EmptyState';
import { toast } from 'sonner';
import { getErrorMessage } from '@/lib/utils';

export default function AnomaliesPage() {
  const [data, setData] = useState<AnomalyResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnomalies = async () => {
      setLoading(true);
      try {
        const res = await api.get('/ai/anomalies');
        setData(res.data);
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchAnomalies();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-text-primary">Anomaly Detection</h2>
        <p className="text-sm text-text-secondary">Transactions that look unusual compared to your spending patterns</p>
      </div>

      {!loading && data && data.total_anomalies > 0 && (
        <div className="rounded-xl bg-warning-light p-4 border border-warning/20">
          <p className="text-sm font-medium text-warning">
            <span className="font-bold">{data.total_anomalies}</span> anomalies detected across your transactions.
          </p>
        </div>
      )}

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map(i => <LoadingSkeleton key={i} type="card" />)}
        </div>
      ) : data && data.anomalies.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.anomalies.map((anomaly) => (
            <AnomalyCard key={anomaly.id} anomaly={anomaly} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={CheckCircle2}
          title="No anomalies found"
          description="Your spending looks normal based on your history! Keep it up."
        />
      )}
    </div>
  );
}
