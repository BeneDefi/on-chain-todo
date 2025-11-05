// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title TodoList
 * @author On-Chain Tasks
 * @notice A fully on-chain task management system with advanced features
 * @dev All task data is stored permanently on Base L2
 */
contract TodoList {
    // Task priority levels
    enum Priority {
        LOW,
        MEDIUM,
        HIGH
    }

    // Task structure stored on-chain
    struct Task {
        uint256 id;
        address owner;
        string title;
        string description;
        Priority priority;
        string category;
        uint256 dueDate; // Unix timestamp
        bool completed;
        uint256 createdAt; // Unix timestamp
    }

    // State variables
    uint256 private taskCounter;
    mapping(uint256 => Task) private tasks;
    mapping(address => uint256[]) private userTasks;

    // Events
    event TaskCreated(uint256 indexed taskId, address indexed owner, string title);
    event TaskUpdated(uint256 indexed taskId, string title);
    event TaskToggled(uint256 indexed taskId, bool completed);
    event TaskDeleted(uint256 indexed taskId, address indexed owner);

    // Modifiers
    modifier onlyTaskOwner(uint256 _taskId) {
        require(tasks[_taskId].owner == msg.sender, "Not task owner");
        _;
    }

    modifier taskExists(uint256 _taskId) {
        require(tasks[_taskId].owner != address(0), "Task does not exist");
        _;
    }

    /**
     * @notice Create a new task
     * @param _title Task title (required)
     * @param _description Task description
     * @param _priority Priority level (0: LOW, 1: MEDIUM, 2: HIGH)
     * @param _category Task category
     * @param _dueDate Due date as Unix timestamp (0 for no due date)
     */
    function createTask(
        string memory _title,
        string memory _description,
        Priority _priority,
        string memory _category,
        uint256 _dueDate
    ) external {
        require(bytes(_title).length > 0, "Title required");
        require(bytes(_title).length <= 200, "Title too long");
        require(bytes(_description).length <= 1000, "Description too long");
        require(bytes(_category).length > 0, "Category required");

        taskCounter++;
        uint256 newTaskId = taskCounter;

        Task memory newTask = Task({
            id: newTaskId,
            owner: msg.sender,
            title: _title,
            description: _description,
            priority: _priority,
            category: _category,
            dueDate: _dueDate,
            completed: false,
            createdAt: block.timestamp
        });

        tasks[newTaskId] = newTask;
        userTasks[msg.sender].push(newTaskId);

        emit TaskCreated(newTaskId, msg.sender, _title);
    }

    /**
     * @notice Update an existing task
     * @param _taskId ID of the task to update
     * @param _title New title
     * @param _description New description
     * @param _priority New priority level
     * @param _category New category
     * @param _dueDate New due date
     */
    function updateTask(
        uint256 _taskId,
        string memory _title,
        string memory _description,
        Priority _priority,
        string memory _category,
        uint256 _dueDate
    ) external taskExists(_taskId) onlyTaskOwner(_taskId) {
        require(bytes(_title).length > 0, "Title required");
        require(bytes(_title).length <= 200, "Title too long");
        require(bytes(_description).length <= 1000, "Description too long");
        require(bytes(_category).length > 0, "Category required");

        Task storage task = tasks[_taskId];
        task.title = _title;
        task.description = _description;
        task.priority = _priority;
        task.category = _category;
        task.dueDate = _dueDate;

        emit TaskUpdated(_taskId, _title);
    }

    /**
     * @notice Toggle task completion status
     * @param _taskId ID of the task to toggle
     */
    function toggleComplete(uint256 _taskId)
        external
        taskExists(_taskId)
        onlyTaskOwner(_taskId)
    {
        Task storage task = tasks[_taskId];
        task.completed = !task.completed;

        emit TaskToggled(_taskId, task.completed);
    }

    /**
     * @notice Delete a task
     * @param _taskId ID of the task to delete
     */
    function deleteTask(uint256 _taskId)
        external
        taskExists(_taskId)
        onlyTaskOwner(_taskId)
    {
        address owner = tasks[_taskId].owner;
        
        // Remove from user's task list
        uint256[] storage userTaskList = userTasks[owner];
        for (uint256 i = 0; i < userTaskList.length; i++) {
            if (userTaskList[i] == _taskId) {
                userTaskList[i] = userTaskList[userTaskList.length - 1];
                userTaskList.pop();
                break;
            }
        }

        // Delete the task
        delete tasks[_taskId];

        emit TaskDeleted(_taskId, owner);
    }

    /**
     * @notice Get a specific task by ID
     * @param _taskId ID of the task
     * @return Task struct
     */
    function getTask(uint256 _taskId)
        external
        view
        taskExists(_taskId)
        returns (Task memory)
    {
        return tasks[_taskId];
    }

    /**
     * @notice Get all tasks for the caller
     * @return Array of Task structs
     */
    function getMyTasks() external view returns (Task[] memory) {
        uint256[] memory taskIds = userTasks[msg.sender];
        uint256 activeCount = 0;

        // Count active (non-deleted) tasks
        for (uint256 i = 0; i < taskIds.length; i++) {
            if (tasks[taskIds[i]].owner != address(0)) {
                activeCount++;
            }
        }

        // Build array of active tasks
        Task[] memory myTasks = new Task[](activeCount);
        uint256 index = 0;

        for (uint256 i = 0; i < taskIds.length; i++) {
            if (tasks[taskIds[i]].owner != address(0)) {
                myTasks[index] = tasks[taskIds[i]];
                index++;
            }
        }

        return myTasks;
    }

    /**
     * @notice Get total number of tasks created
     * @return Total task count
     */
    function getTotalTaskCount() external view returns (uint256) {
        return taskCounter;
    }

    /**
     * @notice Get number of tasks for a specific user
     * @param _user Address of the user
     * @return User's task count
     */
    function getUserTaskCount(address _user) external view returns (uint256) {
        uint256[] memory taskIds = userTasks[_user];
        uint256 count = 0;

        for (uint256 i = 0; i < taskIds.length; i++) {
            if (tasks[taskIds[i]].owner != address(0)) {
                count++;
            }
        }

        return count;
    }
}
