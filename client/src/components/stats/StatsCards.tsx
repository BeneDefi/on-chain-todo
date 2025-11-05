import { Card } from '@/components/ui/card';
import { CheckCircle2, Clock, AlertCircle, ListTodo } from 'lucide-react';
import type { TaskStatistics } from '@shared/schema';

interface StatsCardsProps {
  stats: TaskStatistics;
  isLoading?: boolean;
}

export function StatsCards({ stats, isLoading }: StatsCardsProps) {
  const statCards = [
    {
      title: 'Total Tasks',
      value: stats.total,
      icon: ListTodo,
      color: 'text-primary',
      testId: 'stat-total',
    },
    {
      title: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'text-success',
      testId: 'stat-completed',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'text-warning',
      testId: 'stat-pending',
    },
    {
      title: 'High Priority',
      value: stats.highPriority,
      icon: AlertCircle,
      color: 'text-priority-high',
      testId: 'stat-high-priority',
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="p-4">
            <div className="animate-pulse space-y-3">
              <div className="h-4 w-20 rounded bg-muted" />
              <div className="h-8 w-12 rounded bg-muted" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {statCards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} className="p-4 hover-elevate" data-testid={stat.testId}>
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </p>
              <Icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <div className="text-3xl font-bold" data-testid={`${stat.testId}-value`}>
              {stat.value}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
