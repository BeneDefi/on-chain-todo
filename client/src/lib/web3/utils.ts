import type { Task, TaskDisplay } from "@shared/schema";

export function convertTaskToDisplay(task: Task): TaskDisplay {
  return {
    ...task,
    id: task.id.toString(),
    dueDate: task.dueDate > 0n ? new Date(Number(task.dueDate) * 1000) : null,
    createdAt: new Date(Number(task.createdAt) * 1000),
  };
}

export function truncateAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function getExplorerUrl(chainId: number, hash: string): string {
  if (chainId === 8453) {
    return `https://basescan.org/tx/${hash}`;
  } else if (chainId === 84532) {
    return `https://sepolia.basescan.org/tx/${hash}`;
  }
  return `https://basescan.org/tx/${hash}`;
}

export function getDateTimestamp(date: Date | null): bigint {
  if (!date) return 0n;
  return BigInt(Math.floor(date.getTime() / 1000));
}
