# 📝 TodoList Smart Contract

A fully on-chain task management system deployed on Base L2.

## Features

- ✅ **Complete CRUD Operations**: Create, Read, Update, Delete tasks
- 🎯 **Priority Levels**: Low, Medium, High
- 📁 **Categories**: Organize tasks by category (Work, Personal, Health, etc.)
- 📅 **Due Dates**: Set deadlines with Unix timestamps
- ✔️ **Completion Tracking**: Toggle task completion status
- 🔒 **Ownership Control**: Only task owners can modify their tasks
- ⛽ **Gas Optimized**: Efficient storage and operations

## Contract Structure

### Task Struct
```solidity
struct Task {
    uint256 id;           // Unique task identifier
    address owner;        // Task owner address
    string title;         // Task title (max 200 chars)
    string description;   // Task description (max 1000 chars)
    Priority priority;    // LOW (0), MEDIUM (1), HIGH (2)
    string category;      // Task category
    uint256 dueDate;      // Unix timestamp (0 for no due date)
    bool completed;       // Completion status
    uint256 createdAt;    // Creation timestamp
}
```

## Main Functions

### Create Task
```solidity
function createTask(
    string memory _title,
    string memory _description,
    Priority _priority,
    string memory _category,
    uint256 _dueDate
) external
```

### Update Task
```solidity
function updateTask(
    uint256 _taskId,
    string memory _title,
    string memory _description,
    Priority _priority,
    string memory _category,
    uint256 _dueDate
) external
```

### Toggle Completion
```solidity
function toggleComplete(uint256 _taskId) external
```

### Delete Task
```solidity
function deleteTask(uint256 _taskId) external
```

### Get Task
```solidity
function getTask(uint256 _taskId) external view returns (Task memory)
```

### Get My Tasks
```solidity
function getMyTasks() external view returns (Task[] memory)
```

## Events

- `TaskCreated(uint256 indexed taskId, address indexed owner, string title)`
- `TaskUpdated(uint256 indexed taskId, string title)`
- `TaskToggled(uint256 indexed taskId, bool completed)`
- `TaskDeleted(uint256 indexed taskId, address indexed owner)`

## Development

### Compile
```bash
forge build
```

### Test
```bash
forge test -vv
```

### Deploy to Base Sepolia (Testnet)
```bash
forge script script/Deploy.s.sol --rpc-url base_sepolia --broadcast --verify
```

### Deploy to Base Mainnet
```bash
forge script script/Deploy.s.sol --rpc-url base --broadcast --verify
```

## Testing

The contract includes comprehensive tests covering:
- Task creation with validation
- Task updates by owner only
- Completion toggling
- Task deletion
- Multiple user scenarios
- Error cases and reverts

Run tests:
```bash
forge test -vv
```

For gas reports:
```bash
forge test --gas-report
```

## Security Features

1. **Ownership Checks**: Only task owners can modify/delete their tasks
2. **Input Validation**: Title/description length limits, required fields
3. **Existence Checks**: Prevents operations on non-existent tasks
4. **Clean Deletion**: Properly removes tasks from user arrays

## Gas Optimization

- Uses `memory` for function parameters and returns
- Efficient task deletion with array swap-and-pop
- Optimized storage layout
- Compiler optimizations enabled (200 runs)

## License

MIT
