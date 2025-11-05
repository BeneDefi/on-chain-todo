// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import "../src/TodoList.sol";

contract TodoListTest is Test {
    TodoList public todoList;
    address public user1 = address(0x1);
    address public user2 = address(0x2);

    function setUp() public {
        todoList = new TodoList();
    }

    function testCreateTask() public {
        vm.prank(user1);
        todoList.createTask(
            "Test Task",
            "This is a test",
            TodoList.Priority.MEDIUM,
            "Personal",
            block.timestamp + 1 days
        );

        TodoList.Task memory task = todoList.getTask(1);
        assertEq(task.title, "Test Task");
        assertEq(task.owner, user1);
        assertEq(uint8(task.priority), uint8(TodoList.Priority.MEDIUM));
        assertFalse(task.completed);
    }

    function testCreateTaskWithEmptyTitle() public {
        vm.prank(user1);
        vm.expectRevert("Title required");
        todoList.createTask(
            "",
            "Description",
            TodoList.Priority.LOW,
            "Work",
            0
        );
    }

    function testUpdateTask() public {
        vm.startPrank(user1);
        
        todoList.createTask(
            "Original Title",
            "Original Description",
            TodoList.Priority.LOW,
            "Personal",
            0
        );

        todoList.updateTask(
            1,
            "Updated Title",
            "Updated Description",
            TodoList.Priority.HIGH,
            "Work",
            block.timestamp + 2 days
        );

        TodoList.Task memory task = todoList.getTask(1);
        assertEq(task.title, "Updated Title");
        assertEq(task.description, "Updated Description");
        assertEq(uint8(task.priority), uint8(TodoList.Priority.HIGH));
        assertEq(task.category, "Work");
        
        vm.stopPrank();
    }

    function testUpdateTaskByNonOwner() public {
        vm.prank(user1);
        todoList.createTask(
            "User1 Task",
            "Description",
            TodoList.Priority.MEDIUM,
            "Personal",
            0
        );

        vm.prank(user2);
        vm.expectRevert("Not task owner");
        todoList.updateTask(
            1,
            "Hacked",
            "Hacked",
            TodoList.Priority.HIGH,
            "Hacked",
            0
        );
    }

    function testToggleComplete() public {
        vm.startPrank(user1);
        
        todoList.createTask(
            "Task to Complete",
            "Description",
            TodoList.Priority.MEDIUM,
            "Personal",
            0
        );

        todoList.toggleComplete(1);
        TodoList.Task memory task1 = todoList.getTask(1);
        assertTrue(task1.completed);

        todoList.toggleComplete(1);
        TodoList.Task memory task2 = todoList.getTask(1);
        assertFalse(task2.completed);
        
        vm.stopPrank();
    }

    function testDeleteTask() public {
        vm.startPrank(user1);
        
        todoList.createTask(
            "Task to Delete",
            "Description",
            TodoList.Priority.LOW,
            "Personal",
            0
        );

        todoList.deleteTask(1);
        
        vm.expectRevert("Task does not exist");
        todoList.getTask(1);
        
        vm.stopPrank();
    }

    function testGetMyTasks() public {
        vm.startPrank(user1);
        
        // Create multiple tasks
        todoList.createTask("Task 1", "Desc 1", TodoList.Priority.HIGH, "Work", 0);
        todoList.createTask("Task 2", "Desc 2", TodoList.Priority.MEDIUM, "Personal", 0);
        todoList.createTask("Task 3", "Desc 3", TodoList.Priority.LOW, "Health", 0);

        TodoList.Task[] memory tasks = todoList.getMyTasks();
        assertEq(tasks.length, 3);
        assertEq(tasks[0].title, "Task 1");
        assertEq(tasks[1].title, "Task 2");
        assertEq(tasks[2].title, "Task 3");
        
        vm.stopPrank();
    }

    function testMultipleUsers() public {
        vm.prank(user1);
        todoList.createTask("User1 Task", "Desc", TodoList.Priority.MEDIUM, "Personal", 0);

        vm.prank(user2);
        todoList.createTask("User2 Task", "Desc", TodoList.Priority.HIGH, "Work", 0);

        vm.prank(user1);
        TodoList.Task[] memory user1Tasks = todoList.getMyTasks();
        assertEq(user1Tasks.length, 1);
        assertEq(user1Tasks[0].title, "User1 Task");

        vm.prank(user2);
        TodoList.Task[] memory user2Tasks = todoList.getMyTasks();
        assertEq(user2Tasks.length, 1);
        assertEq(user2Tasks[0].title, "User2 Task");
    }

    function testTaskCounter() public {
        assertEq(todoList.getTotalTaskCount(), 0);

        vm.prank(user1);
        todoList.createTask("Task 1", "Desc", TodoList.Priority.MEDIUM, "Personal", 0);
        assertEq(todoList.getTotalTaskCount(), 1);

        vm.prank(user2);
        todoList.createTask("Task 2", "Desc", TodoList.Priority.HIGH, "Work", 0);
        assertEq(todoList.getTotalTaskCount(), 2);
    }
}
