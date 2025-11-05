import { useReadContract, useWriteContract, useWaitForTransactionReceipt, useAccount } from 'wagmi';
import { useChainId } from 'wagmi';
import { TODO_CONTRACT_ABI, CONTRACT_ADDRESSES } from '@/lib/web3/contract';
import { convertTaskToDisplay, getDateTimestamp } from '@/lib/web3/utils';
import type { Task, TaskDisplay, CreateTaskInput, UpdateTaskInput } from '@shared/schema';

export function useTaskContract() {
  const chainId = useChainId();
  
  const contractAddress = chainId === 8453 
    ? CONTRACT_ADDRESSES.BASE_MAINNET 
    : CONTRACT_ADDRESSES.BASE_SEPOLIA;

  const isValidAddress = contractAddress !== '0x0000000000000000000000000000000000000000';

  return {
    contractAddress,
    isValidAddress,
    chainId,
  };
}

export function useGetMyTasks() {
  const { contractAddress, isValidAddress } = useTaskContract();
  const { address } = useAccount();

  const { data, isLoading, error, refetch } = useReadContract({
    address: contractAddress,
    abi: TODO_CONTRACT_ABI,
    functionName: 'getMyTasks',
    account: address,
    query: {
      enabled: isValidAddress && !!address,
    },
  });

  const tasks: TaskDisplay[] = data
    ? (data as Task[]).map(convertTaskToDisplay)
    : [];

  return {
    tasks,
    isLoading,
    error,
    refetch,
  };
}

export function useCreateTask() {
  const { contractAddress } = useTaskContract();
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const createTask = (input: CreateTaskInput) => {
    writeContract({
      address: contractAddress,
      abi: TODO_CONTRACT_ABI,
      functionName: 'createTask',
      args: [
        input.title,
        input.description || '',
        input.priority,
        input.category,
        getDateTimestamp(input.dueDate || null),
      ],
    });
  };

  return {
    createTask,
    isPending: isPending || isConfirming,
    isSuccess,
    error,
    hash,
  };
}

export function useUpdateTask() {
  const { contractAddress } = useTaskContract();
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const updateTask = (taskId: string, input: UpdateTaskInput) => {
    writeContract({
      address: contractAddress,
      abi: TODO_CONTRACT_ABI,
      functionName: 'updateTask',
      args: [
        BigInt(taskId),
        input.title || '',
        input.description || '',
        input.priority || 0,
        input.category || '',
        getDateTimestamp(input.dueDate || null),
      ],
    });
  };

  return {
    updateTask,
    isPending: isPending || isConfirming,
    isSuccess,
    error,
    hash,
  };
}

export function useToggleTask() {
  const { contractAddress } = useTaskContract();
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const toggleTask = (taskId: string) => {
    writeContract({
      address: contractAddress,
      abi: TODO_CONTRACT_ABI,
      functionName: 'toggleComplete',
      args: [BigInt(taskId)],
    });
  };

  return {
    toggleTask,
    isPending: isPending || isConfirming,
    isSuccess,
    error,
    hash,
  };
}

export function useDeleteTask() {
  const { contractAddress } = useTaskContract();
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const deleteTask = (taskId: string) => {
    writeContract({
      address: contractAddress,
      abi: TODO_CONTRACT_ABI,
      functionName: 'deleteTask',
      args: [BigInt(taskId)],
    });
  };

  return {
    deleteTask,
    isPending: isPending || isConfirming,
    isSuccess,
    error,
    hash,
  };
}
