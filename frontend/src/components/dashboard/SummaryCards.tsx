import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardSummary } from "@/types";
import { formatCurrency, cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

interface SummaryCardsProps {
  data: DashboardSummary;
}

export default function SummaryCards({ data }: SummaryCardsProps) {
  const cards = [
    {
      title: "Total Income",
      value: data.totalIncome,
      icon: TrendingUp,
      color: "text-income",
      bgColor: "bg-success-light",
    },
    {
      title: "Total Expense",
      value: data.totalExpense,
      icon: TrendingDown,
      color: "text-expense",
      bgColor: "bg-danger-light",
    },
    {
      title: "Net Balance",
      value: data.netBalance,
      icon: Wallet,
      color: data.netBalance >= 0 ? "text-income" : "text-expense",
      bgColor: "bg-accent-light",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.title} className="border-none shadow-sm overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-text-secondary">
              {card.title}
            </CardTitle>
            <div className={cn("p-2 rounded-lg", card.bgColor)}>
              <card.icon className={cn("h-4 w-4", card.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className={cn("text-2xl font-bold tabular-nums", card.color)}>
              {formatCurrency(card.value)}
            </div>
            <p className="text-[10px] text-text-muted mt-1 uppercase font-semibold tracking-wider">
              Updated just now
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
