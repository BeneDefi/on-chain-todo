import { useState, useMemo, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { Header } from '@/components/layout/Header';
import { StatsCards } from '@/components/stats/StatsCards';
import { TaskForm } from '@/components/tasks/TaskForm';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { TaskList } from '@/components/tasks/TaskList';
import { EditTaskDialog } from '@/components/tasks/EditTaskDialog';
import { EmptyState } from '@/components/EmptyState';
import { TransactionToast } from '@/components/TransactionToast';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import {
  useGetMyTasks,
  useCreateTask,
  useUpdateTask,
  useToggleTask,
  useDeleteTask,
  useTaskContract,
} from '@/hooks/useTaskContract';
import type { TaskDisplay, TaskFilter, TaskSort, CreateTaskInput, UpdateTaskInput, TaskStatistics } from '@shared/schema';
import { TaskPriority } from '@shared/schema';

export default function HomePage() {
  const { address, isConnected, chain } = useAccount();
  const { toast } = useToast();
  const { isValidAddress } = useTaskContract();
  
  const { tasks, isLoading: isLoadingTasks, refetch } = useGetMyTasks();
  const { createTask, isPending: isCreating, isSuccess: createSuccess, hash: createHash } = useCreateTask();
  const { updateTask, isPending: isUpdating, isSuccess: updateSuccess, hash: updateHash } = useUpdateTask();
  const { toggleTask, isPending: isToggling, isSuccess: toggleSuccess, hash: toggleHash } = useToggleTask();
  const { deleteTask, isPending: isDeleting, isSuccess: deleteSuccess, hash: deleteHash } = useDeleteTask();
  
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [sort, setSort] = useState<TaskSort>('date');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [editingTask, setEditingTask] = useState<TaskDisplay | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [pendingTaskId, setPendingTaskId] = useState<string | null>(null);

  const isCorrectNetwork = chain?.id === 8453 || chain?.id === 84532;

  useEffect(() => {
    if (createSuccess) {
      toast({
        title: 'Task Created',
        description: <TransactionToast hash={createHash} chainId={chain?.id || 8453} status="success" title="Task created successfully" />,
      });
      refetch();
    }
  }, [createSuccess, createHash, chain, toast, refetch]);

  useEffect(() => {
    if (updateSuccess) {
      toast({
        title: 'Task Updated',
        description: <TransactionToast hash={updateHash} chainId={chain?.id || 8453} status="success" title="Task updated successfully" />,
      });
      setIsEditDialogOpen(false);
      refetch();
    }
  }, [updateSuccess, updateHash, chain, toast, refetch]);

  useEffect(() => {
    if (toggleSuccess) {
      toast({
        title: 'Task Status Changed',
        description: <TransactionToast hash={toggleHash} chainId={chain?.id || 8453} status="success" title="Task status updated" />,
      });
      setPendingTaskId(null);
      refetch();
    }
  }, [toggleSuccess, toggleHash, chain, toast, refetch]);

  useEffect(() => {
    if (deleteSuccess) {
      toast({
        title: 'Task Deleted',
        description: <TransactionToast hash={deleteHash} chainId={chain?.id || 8453} status="success" title="Task deleted successfully" />,
      });
      setPendingTaskId(null);
      refetch();
    }
  }, [deleteSuccess, deleteHash, chain, toast, refetch]);

  const handleCreateTask = (data: CreateTaskInput) => {
    if (!isValidAddress) {
      toast({
        title: 'Contract Not Deployed',
        description: 'Please deploy the contract first. See DEPLOYMENT_GUIDE.md for instructions.',
        variant: 'destructive',
      });
      return;
    }
    
    toast({
      title: 'Creating Task',
      description: <TransactionToast chainId={chain?.id || 8453} status="pending" title="Confirm transaction in your wallet..." />,
    });
    
    createTask(data);
  };

  const handleToggleTask = (taskId: string) => {
    if (!isValidAddress) return;
    
    setPendingTaskId(taskId);
    toast({
      title: 'Updating Status',
      description: <TransactionToast chainId={chain?.id || 8453} status="pending" title="Confirm transaction in your wallet..." />,
    });
    
    toggleTask(taskId);
  };

  const handleDeleteTask = (taskId: string) => {
    if (!isValidAddress) return;
    
    setPendingTaskId(taskId);
    toast({
      title: 'Deleting Task',
      description: <TransactionToast chainId={chain?.id || 8453} status="pending" title="Confirm transaction in your wallet..." />,
    });
    
    deleteTask(taskId);
  };

  const handleEditTask = (task: TaskDisplay) => {
    setEditingTask(task);
    setIsEditDialogOpen(true);
  };

  const handleUpdateTask = (taskId: string, data: UpdateTaskInput) => {
    if (!isValidAddress) return;
    
    toast({
      title: 'Updating Task',
      description: <TransactionToast chainId={chain?.id || 8453} status="pending" title="Confirm transaction in your wallet..." />,
    });
    
    updateTask(taskId, data);
  };

  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks;

    if (filter === 'active') {
      filtered = filtered.filter(t => !t.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(t => t.completed);
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.category === categoryFilter);
    }

    const sorted = [...filtered].sort((a, b) => {
      if (sort === 'date') {
        return b.createdAt.getTime() - a.createdAt.getTime();
      } else if (sort === 'priority') {
        return b.priority - a.priority;
      } else {
        return a.title.localeCompare(b.title);
      }
    });

    return sorted;
  }, [tasks, filter, sort, categoryFilter]);

  const statistics: TaskStatistics = useMemo(() => {
    const completed = tasks.filter(t => t.completed).length;
    const pending = tasks.filter(t => !t.completed).length;
    const highPriority = tasks.filter(t => t.priority === TaskPriority.HIGH && !t.completed).length;
    const overdue = tasks.filter(t => 
      t.dueDate && !t.completed && t.dueDate < new Date()
    ).length;

    const byCategory: Record<string, number> = {};
    tasks.forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + 1;
    });

    return {
      total: tasks.length,
      completed,
      pending,
      highPriority,
      overdue,
      byCategory,
    };
  }, [tasks]);

  if (!isConnected) {
    return (
      <>
        <Header />
        <EmptyState />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-6 md:py-8 max-w-5xl">
        {!isCorrectNetwork && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="flex items-center justify-between flex-wrap gap-2">
              <span>Please switch to Base Mainnet or Base Sepolia to use this app.</span>
              <Button variant="outline" size="sm" asChild>
                <a
                  href="https://chainlist.org/chain/8453"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1"
                >
                  Add Network
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Dashboard</h2>
            <p className="text-muted-foreground">
              Manage your tasks on Base L2. All data is stored permanently on-chain.
            </p>
          </div>

          <StatsCards stats={statistics} isLoading={isLoadingTasks} />

          <TaskForm onSubmit={handleCreateTask} isPending={isCreating} />

          {!isValidAddress && (
            <Alert className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <div className="space-y-2">
                  <p className="font-semibold">Smart contract not deployed yet</p>
                  <p className="text-sm">
                    Follow the deployment guide to deploy the TodoList contract to Base L2.
                    See <code className="text-xs bg-muted px-1 py-0.5 rounded">DEPLOYMENT_GUIDE.md</code> for step-by-step instructions.
                  </p>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <TaskFilters
              filter={filter}
              sort={sort}
              categoryFilter={categoryFilter}
              onFilterChange={setFilter}
              onSortChange={setSort}
              onCategoryChange={setCategoryFilter}
            />

            <TaskList
              tasks={filteredAndSortedTasks}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
              onEdit={handleEditTask}
              isPending={isToggling || isDeleting || pendingTaskId !== null}
              isLoading={isLoadingTasks}
            />
          </div>
        </div>
      </main>

      <EditTaskDialog
        task={editingTask}
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        onSubmit={handleUpdateTask}
        isPending={isUpdating}
      />
    </>
  );
}
