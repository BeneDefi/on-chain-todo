export const TODO_CONTRACT_ABI = [
  {
    inputs: [
      { internalType: "string", name: "_title", type: "string" },
      { internalType: "string", name: "_description", type: "string" },
      { internalType: "uint8", name: "_priority", type: "uint8" },
      { internalType: "string", name: "_category", type: "string" },
      { internalType: "uint256", name: "_dueDate", type: "uint256" }
    ],
    name: "createTask",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [{ internalType: "uint256", name: "_taskId", type: "uint256" }],
    name: "deleteTask",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [],
    name: "getMyTasks",
    outputs: [
      {
        components: [
          { internalType: "uint256", name: "id", type: "uint256" },
          { internalType: "address", name: "owner", type: "address" },
          { internalType: "string", name: "title", type: "string" },
          { internalType: "string", name: "description", type: "string" },
          { internalType: "uint8", name: "priority", type: "uint8" },
          { internalType: "string", name: "category", type: "string" },
          { internalType: "uint256", name: "dueDate", type: "uint256" },
          { internalType: "bool", name: "completed", type: "bool" },
          { internalType: "uint256", name: "createdAt", type: "uint256" }
        ],
        internalType: "struct TodoList.Task[]",
        name: "",
        type: "tuple[]"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [{ internalType: "uint256", name: "_taskId", type: "uint256" }],
    name: "getTask",
    outputs: [
      {
        components: [
          { internalType: "uint256", name: "id", type: "uint256" },
          { internalType: "address", name: "owner", type: "address" },
          { internalType: "string", name: "title", type: "string" },
          { internalType: "string", name: "description", type: "string" },
          { internalType: "uint8", name: "priority", type: "uint8" },
          { internalType: "string", name: "category", type: "string" },
          { internalType: "uint256", name: "dueDate", type: "uint256" },
          { internalType: "bool", name: "completed", type: "bool" },
          { internalType: "uint256", name: "createdAt", type: "uint256" }
        ],
        internalType: "struct TodoList.Task",
        name: "",
        type: "tuple"
      }
    ],
    stateMutability: "view",
    type: "function"
  },
  {
    inputs: [{ internalType: "uint256", name: "_taskId", type: "uint256" }],
    name: "toggleComplete",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    inputs: [
      { internalType: "uint256", name: "_taskId", type: "uint256" },
      { internalType: "string", name: "_title", type: "string" },
      { internalType: "string", name: "_description", type: "string" },
      { internalType: "uint8", name: "_priority", type: "uint8" },
      { internalType: "string", name: "_category", type: "string" },
      { internalType: "uint256", name: "_dueDate", type: "uint256" }
    ],
    name: "updateTask",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "uint256", name: "taskId", type: "uint256" },
      { indexed: true, internalType: "address", name: "owner", type: "address" },
      { indexed: false, internalType: "string", name: "title", type: "string" }
    ],
    name: "TaskCreated",
    type: "event"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "uint256", name: "taskId", type: "uint256" },
      { indexed: true, internalType: "address", name: "owner", type: "address" }
    ],
    name: "TaskDeleted",
    type: "event"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "uint256", name: "taskId", type: "uint256" },
      { indexed: false, internalType: "bool", name: "completed", type: "bool" }
    ],
    name: "TaskToggled",
    type: "event"
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "uint256", name: "taskId", type: "uint256" },
      { indexed: false, internalType: "string", name: "title", type: "string" }
    ],
    name: "TaskUpdated",
    type: "event"
  }
] as const;

export const CONTRACT_ADDRESSES = {
  // Will be updated after deployment
  BASE_MAINNET: '0x0000000000000000000000000000000000000000' as `0x${string}`,
  BASE_SEPOLIA: '0x0000000000000000000000000000000000000000' as `0x${string}`,
} as const;
