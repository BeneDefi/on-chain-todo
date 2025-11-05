import { format } from 'date-fns';
import { Calendar, Edit, Loader2, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import type { TaskDisplay } from '@shared/schema';
import { TaskPriority } from '@shared/schema';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  task: TaskDisplay;
  onToggle: (taskId: string) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: TaskDisplay) => void;
  isPending: boolean;
}

export function TaskItem({ task, onToggle, onDelete, onEdit, isPending }: TaskItemProps) {
  const priorityColors = {
    [TaskPriority.LOW]: 'bg-priority-low',
    [TaskPriority.MEDIUM]: 'bg-priority-medium',
    [TaskPriority.HIGH]: 'bg-priority-high',
  };

  const priorityLabels = {
    [TaskPriority.LOW]: 'Low',
    [TaskPriority.MEDIUM]: 'Medium',
    [TaskPriority.HIGH]: 'High',
  };

  const priorityBadgeColors = {
    [TaskPriority.LOW]: 'bg-priority-low/10 text-priority-low border-priority-low/20',
    [TaskPriority.MEDIUM]: 'bg-priority-medium/10 text-priority-medium border-priority-medium/20',
    [TaskPriority.HIGH]: 'bg-priority-high/10 text-priority-high border-priority-high/20',
  };

  const isOverdue = task.dueDate && !task.completed && task.dueDate < new Date();

  return (
    <Card
      className={cn(
        'p-4 transition-all relative',
        task.completed && 'opacity-60'
      )}
      data-testid={`task-item-${task.id}`}
    >
      <div className={cn('absolute left-0 top-0 bottom-0 w-1 rounded-l-md', priorityColors[task.priority])} />
      <div className="flex items-start gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task.id)}
          disabled={isPending}
          className="mt-1"
          data-testid={`checkbox-task-${task.id}`}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3
              className={cn(
                'text-lg font-semibold break-words',
                task.completed && 'line-through text-muted-foreground'
              )}
              data-testid={`text-task-title-${task.id}`}
            >
              {task.title}
            </h3>

            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(task)}
                disabled={isPending}
                data-testid={`button-edit-${task.id}`}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(task.id)}
                disabled={isPending}
                data-testid={`button-delete-${task.id}`}
              >
                {isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4 text-destructive" />
                )}
              </Button>
            </div>
          </div>

          {task.description && (
            <p className="mt-2 text-sm text-muted-foreground break-words" data-testid={`text-task-description-${task.id}`}>
              {task.description}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className={priorityBadgeColors[task.priority]}
              data-testid={`badge-priority-${task.id}`}
            >
              {priorityLabels[task.priority]}
            </Badge>

            <Badge variant="outline" data-testid={`badge-category-${task.id}`}>
              {task.category}
            </Badge>

            {task.dueDate && (
              <Badge
                variant="outline"
                className={cn(isOverdue && 'border-destructive text-destructive')}
                data-testid={`badge-due-date-${task.id}`}
              >
                <Calendar className="mr-1 h-3 w-3" />
                {format(task.dueDate, 'MMM d, yyyy')}
              </Badge>
            )}

            <span className="text-xs text-muted-foreground" data-testid={`text-created-${task.id}`}>
              Created {format(task.createdAt, 'MMM d, yyyy')}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
