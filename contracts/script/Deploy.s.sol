// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Script.sol";
import "../src/TodoList.sol";

/**
 * @title Deploy Script for TodoList Contract
 * @notice Deploys the TodoList contract to Base L2
 * @dev Run with: forge script script/Deploy.s.sol --rpc-url <network> --broadcast --verify
 */
contract DeployScript is Script {
    function run() external {
        // Get private key from environment
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        
        // Start broadcasting transactions
        vm.startBroadcast(deployerPrivateKey);

        // Deploy the contract
        TodoList todoList = new TodoList();

        console.log("TodoList deployed to:", address(todoList));
        console.log("Deployer address:", vm.addr(deployerPrivateKey));

        // Stop broadcasting
        vm.stopBroadcast();
    }
}
