import { TaskItem } from './TaskItem';
import type { TaskDisplay } from '@shared/schema';
import { CheckCircle2 } from 'lucide-react';

interface TaskListProps {
  tasks: TaskDisplay[];
  onToggle: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: TaskDisplay) => void;
  isPending: boolean;
  isLoading?: boolean;
}

export function TaskList({ tasks, onToggle, onDelete, onEdit, isPending, isLoading }: TaskListProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse rounded-lg border p-4 relative">
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-md bg-muted" />
            <div className="space-y-3">
              <div className="h-6 w-3/4 rounded bg-muted" />
              <div className="h-4 w-1/2 rounded bg-muted" />
              <div className="flex gap-2">
                <div className="h-6 w-16 rounded-full bg-muted" />
                <div className="h-6 w-16 rounded-full bg-muted" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle2 className="h-16 w-16 text-muted-foreground/40 mb-4" />
        <h3 className="text-lg font-semibold mb-2" data-testid="text-empty-state">
          No tasks found
        </h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Create your first on-chain task to get started. Your tasks are stored permanently on Base L2.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4" data-testid="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          isPending={isPending}
        />
      ))}
    </div>
  );
}
