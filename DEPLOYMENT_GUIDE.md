# 🚀 Complete Deployment Guide - On-Chain To-Do List

This guide will walk you through deploying the smart contract to Base L2 Mainnet step by step, even if you've never deployed a smart contract before!

---

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Getting Test ETH](#getting-test-eth)
4. [Deploying to Base Sepolia (Testnet)](#deploying-to-base-sepolia-testnet)
5. [Deploying to Base Mainnet](#deploying-to-base-mainnet)
6. [Verifying Your Contract](#verifying-your-contract)
7. [Updating the Frontend](#updating-the-frontend)
8. [Testing the Application](#testing-the-application)
9. [Troubleshooting](#troubleshooting)

---

## 1. Prerequisites

### What You'll Need:
- A computer with internet access
- Basic command line knowledge
- A crypto wallet (MetaMask recommended)
- Some ETH on Base L2 for gas fees (~$5-10 worth)

### Install Required Tools:

#### **Step 1.1: Install Foundry**

Foundry is the toolkit we use to compile, test, and deploy smart contracts.

**On macOS/Linux:**
```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

**On Windows:**
1. Download and install Git Bash: https://git-scm.com/download/win
2. Open Git Bash and run:
```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

**Verify Installation:**
```bash
forge --version
```
You should see output like: `forge 0.2.0 (...)`.

#### **Step 1.2: Install Node.js (if not already installed)**
Download from: https://nodejs.org/ (LTS version recommended)

Verify:
```bash
node --version
npm --version
```

---

## 2. Installation

### **Step 2.1: Navigate to Contract Directory**
```bash
cd contracts
```

### **Step 2.2: Install Foundry Dependencies**
```bash
forge install foundry-rs/forge-std --no-commit
```

This installs the standard library for testing.

### **Step 2.3: Compile the Contract**
```bash
forge build
```

You should see:
```
[⠢] Compiling...
[⠆] Compiling 1 files with 0.8.20
[⠰] Solc 0.8.20 finished in X.XXs
Compiler run successful!
```

### **Step 2.4: Run Tests**
```bash
forge test -vv
```

All tests should pass ✅. Output example:
```
Running 8 tests for test/TodoList.t.sol:TodoListTest
[PASS] testCreateTask() (gas: 123456)
[PASS] testUpdateTask() (gas: 234567)
...
Test result: ok. 8 passed; 0 failed; 0 skipped;
```

---

## 3. Getting Test ETH

Before deploying to mainnet, we'll test on Base Sepolia testnet (free!).

### **Step 3.1: Add Base Sepolia Network to MetaMask**

**Option A: Automatic (Recommended)**
1. Visit https://chainlist.org/chain/84532
2. Click "Connect Wallet"
3. Click "Add to MetaMask"

**Option B: Manual**
1. Open MetaMask → Settings → Networks → Add Network
2. Fill in:
   - **Network Name**: Base Sepolia
   - **RPC URL**: `https://sepolia.base.org`
   - **Chain ID**: `84532`
   - **Currency Symbol**: `ETH`
   - **Block Explorer**: `https://sepolia.basescan.org`

### **Step 3.2: Get Test ETH**

You need Sepolia ETH (testnet):

1. **Get Sepolia ETH from a faucet:**
   - Visit: https://sepoliafaucet.com/
   - Or: https://faucet.quicknode.com/ethereum/sepolia
   - Enter your wallet address
   - Complete CAPTCHA and claim

2. **Bridge to Base Sepolia:**
   - Visit: https://bridge.base.org/
   - Connect your wallet
   - Switch to Sepolia network
   - Bridge your Sepolia ETH to Base Sepolia (small amount, e.g., 0.05 ETH)

---

## 4. Deploying to Base Sepolia (Testnet)

### **Step 4.1: Set Up Environment Variables**

```bash
cd contracts
cp .env.example .env
```

Edit `.env` file:
```bash
# Use nano or your preferred editor
nano .env
```

Add your private key (⚠️ **NEVER share or commit this!**):
```env
PRIVATE_KEY=your_private_key_without_0x_prefix
BASESCAN_API_KEY=ABC123...  # Get from basescan.org (optional for now)
```

**How to Export Private Key from MetaMask:**
1. Open MetaMask
2. Click the three dots → Account Details
3. Click "Export Private Key"
4. Enter your password
5. Copy the key (remove the `0x` prefix when pasting into `.env`)

⚠️ **Security Note:** This private key controls your funds. Keep it secret!

### **Step 4.2: Deploy to Base Sepolia**

```bash
forge script script/Deploy.s.sol \
  --rpc-url base_sepolia \
  --broadcast \
  --verify
```

**What This Does:**
- `--rpc-url base_sepolia`: Connect to Base Sepolia testnet
- `--broadcast`: Actually send the transaction (deploy)
- `--verify`: Auto-verify on BaseScan (needs API key)

### **Step 4.3: Deployment Output**

You'll see something like:
```
== Logs ==
TodoList deployed to: 0x1234567890abcdef1234567890abcdef12345678
Deployer address: 0xYourWalletAddress

ONCHAIN EXECUTION COMPLETE & SUCCESSFUL.
Total Paid: 0.000123456 ETH (123456 gas * avg 1 gwei)
```

**🎉 Congratulations!** You've deployed to testnet!

**Save this contract address** - you'll need it for the frontend.

---

## 5. Deploying to Base Mainnet

Once you've tested on Sepolia, you're ready for mainnet!

### **Step 5.1: Add Base Mainnet to MetaMask**

Visit https://chainlist.org/chain/8453 and click "Add to MetaMask"

Or manually:
- **Network Name**: Base
- **RPC URL**: `https://mainnet.base.org`
- **Chain ID**: `8453`
- **Currency Symbol**: `ETH`
- **Block Explorer**: `https://basescan.org`

### **Step 5.2: Get ETH on Base Mainnet**

You need ~$5-10 worth of ETH for gas:

**Option A: Bridge from Ethereum**
1. Visit https://bridge.base.org/
2. Connect wallet → Switch to Ethereum Mainnet
3. Bridge ETH to Base (takes ~10 minutes)

**Option B: Buy directly on Base**
- Use Coinbase (if you're in supported regions)
- Or buy ETH and bridge as above

### **Step 5.3: Deploy to Base Mainnet**

```bash
forge script script/Deploy.s.sol \
  --rpc-url base \
  --broadcast \
  --verify
```

**Confirm the Transaction:**
- Check the estimated gas cost
- Type `yes` when prompted
- Wait 30-60 seconds for confirmation

### **Step 5.4: Save Your Contract Address**

Output:
```
TodoList deployed to: 0xABCDEF1234567890ABCDEF1234567890ABCDEF12
```

**✅ Your contract is now live on Base Mainnet!**

View it on BaseScan:
```
https://basescan.org/address/0xYOUR_CONTRACT_ADDRESS
```

---

## 6. Verifying Your Contract

If automatic verification failed, verify manually:

### **Step 6.1: Get BaseScan API Key**
1. Go to https://basescan.org/
2. Sign up / Log in
3. Navigate to API Keys → Create New API Key
4. Copy the key and add to your `.env` file

### **Step 6.2: Verify**

```bash
forge verify-contract \
  0xYOUR_CONTRACT_ADDRESS \
  src/TodoList.sol:TodoList \
  --chain-id 8453 \
  --watch
```

For Sepolia (chain ID 84532):
```bash
forge verify-contract \
  0xYOUR_CONTRACT_ADDRESS \
  src/TodoList.sol:TodoList \
  --chain-id 84532 \
  --watch
```

**Verified!** ✅ Users can now read your source code on BaseScan.

---

## 7. Updating the Frontend

### **Step 7.1: Update Contract Address**

Edit `client/src/lib/web3/contract.ts`:

```typescript
export const CONTRACT_ADDRESSES = {
  BASE_MAINNET: '0xYOUR_MAINNET_ADDRESS' as `0x${string}`,
  BASE_SEPOLIA: '0xYOUR_SEPOLIA_ADDRESS' as `0x${string}`,
} as const;
```

### **Step 7.2: Set WalletConnect Project ID (Optional)**

For WalletConnect support:

1. Visit https://cloud.walletconnect.com/
2. Create a project
3. Copy your Project ID
4. Create a `.env` file in the root:

```bash
VITE_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

### **Step 7.3: Run the Application**

```bash
npm install
npm run dev
```

Open http://localhost:5000 in your browser!

---

## 8. Testing the Application

### **Step 8.1: Connect Wallet**
1. Click "Connect Wallet" in the top right
2. Select MetaMask (or your preferred wallet)
3. Approve the connection
4. Switch to Base network if prompted

### **Step 8.2: Create a Task**
1. Fill out the task form:
   - Title: "My First On-Chain Task"
   - Priority: Medium
   - Category: Personal
   - Due Date: Tomorrow
2. Click "Create Task"
3. Confirm the transaction in MetaMask
4. Wait for confirmation (~2 seconds on Base)

### **Step 8.3: Manage Tasks**
- ✅ Click checkbox to complete/uncomplete
- ✏️ Click edit icon to update
- 🗑️ Click delete icon to remove
- 🔍 Use filters to view different task states

**All changes require blockchain transactions!**

---

## 9. Troubleshooting

### **❌ "Insufficient funds for gas"**
- **Solution**: Add more ETH to your wallet. You need enough to cover transaction fees.

### **❌ "Wrong network"**
- **Solution**: Switch to Base or Base Sepolia in MetaMask.

### **❌ "Transaction failed"**
- **Solution**: Try increasing gas limit. Ensure you have enough ETH.

### **❌ "Nonce too low"**
- **Solution**: Reset your MetaMask account:
  - Settings → Advanced → Reset Account

### **❌ "Contract verification failed"**
- **Solution**: 
  1. Check your BaseScan API key is valid
  2. Wait a few minutes and try again
  3. Verify manually using the command in Section 6

### **❌ "Deployment script failed"**
- **Solution**:
  1. Check your private key in `.env` (no 0x prefix!)
  2. Ensure you have enough ETH for gas
  3. Try running `forge clean` then `forge build` again

### **❌ "Cannot read properties of undefined"**
- **Solution**: Make sure you updated the contract address in `contract.ts`

### **Need More Help?**
- **Foundry Documentation**: https://book.getfoundry.sh/
- **Base Documentation**: https://docs.base.org/
- **BaseScan**: https://basescan.org/

---

## 🎉 Congratulations!

You've successfully deployed a production smart contract to Base L2 Mainnet and connected it to a beautiful frontend!

Your tasks are now:
- ✅ Stored permanently on the blockchain
- ✅ Owned by you (only you can modify them)
- ✅ Censorship-resistant
- ✅ Transparently verifiable

---

## Next Steps

1. **Share your app**: Deploy the frontend to production
2. **Add features**: Customize the contract for your needs
3. **Monitor gas costs**: Track transaction costs on BaseScan
4. **Optimize**: Consider batching operations to save gas

**Built with ❤️ on Base L2**
