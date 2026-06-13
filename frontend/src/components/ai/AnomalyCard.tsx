import { Card, CardContent } from "@/components/ui/card";
import { AnomalyRecord } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

interface AnomalyCardProps {
  anomaly: AnomalyRecord;
}

export default function AnomalyCard({ anomaly }: AnomalyCardProps) {
  return (
    <Card className="relative overflow-hidden border-none shadow-sm bg-warning-light/20 hover:shadow-md transition-all border-l-4 border-warning">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 text-warning font-bold uppercase text-[10px] tracking-wider mb-1">
              <AlertTriangle className="h-3 w-3" />
              Unusual Spending
            </div>
            <h3 className="font-bold text-text-primary text-lg">{anomaly.category_name}</h3>
          </div>
          <div className="text-right">
            <div className="text-sm text-text-secondary font-medium">{formatDate(anomaly.date)}</div>
          </div>
        </div>

        <div className="mb-6">
          <div className="text-3xl font-bold text-expense tabular-nums">
            {formatCurrency(anomaly.amount)}
          </div>
          <p className="text-text-secondary text-sm font-medium mt-1">{anomaly.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-warning/10 pt-4">
          <div>
            <p className="text-[10px] uppercase font-bold text-text-muted">Expected Avg</p>
            <p className="text-sm font-semibold text-text-primary">{formatCurrency(anomaly.expected_avg)}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-text-muted">Deviation</p>
            <p className="text-sm font-semibold text-danger">+{anomaly.deviation_percent.toFixed(1)}%</p>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-white/50 p-3 italic text-xs text-text-secondary border border-warning/5">
          "{anomaly.reason}"
        </div>
      </CardContent>
    </Card>
  );
}
