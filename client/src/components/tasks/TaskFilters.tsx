import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { TaskFilter, TaskSort } from '@shared/schema';
import { TaskCategory } from '@shared/schema';

interface TaskFiltersProps {
  filter: TaskFilter;
  sort: TaskSort;
  categoryFilter: string;
  onFilterChange: (filter: TaskFilter) => void;
  onSortChange: (sort: TaskSort) => void;
  onCategoryChange: (category: string) => void;
}

export function TaskFilters({
  filter,
  sort,
  categoryFilter,
  onFilterChange,
  onSortChange,
  onCategoryChange,
}: TaskFiltersProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Tabs value={filter} onValueChange={(v) => onFilterChange(v as TaskFilter)}>
        <TabsList data-testid="filter-tabs">
          <TabsTrigger value="all" data-testid="filter-all">
            All
          </TabsTrigger>
          <TabsTrigger value="active" data-testid="filter-active">
            Active
          </TabsTrigger>
          <TabsTrigger value="completed" data-testid="filter-completed">
            Completed
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-wrap gap-2">
        <Select value={categoryFilter} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-[140px]" data-testid="select-category">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {Object.values(TaskCategory).map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sort} onValueChange={(v) => onSortChange(v as TaskSort)}>
          <SelectTrigger className="w-[140px]" data-testid="select-sort">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Date Created</SelectItem>
            <SelectItem value="priority">Priority</SelectItem>
            <SelectItem value="title">Title</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
