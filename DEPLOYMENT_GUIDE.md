# 🚀 Deployment Guide

This guide will help you deploy the GCWAN Staking Arena on Polygon Amoy testnet.

## 📋 Prerequisites

1. **Node.js 18+** installed
2. **MetaMask** browser extension
3. **MATIC tokens** for gas fees (get from [faucet](https://faucet.polygon.technology/))
4. **Private key** for deployment (create a new wallet for testing)

## 🔧 Setup Steps

### 1. Environment Configuration

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Edit `.env` with your details:

```env
# Private key for deployment (use a test wallet!)
PRIVATE_KEY=your_private_key_here

# Polygon Amoy RPC URL
POLYGON_AMOY_RPC_URL=https://rpc-amoy.polygon.technology

# Polygonscan API Key (optional, for verification)
POLYGONSCAN_API_KEY=your_api_key_here
```

⚠️ **Important**: Never use your main wallet's private key! Create a new test wallet.

### 2. Get Test MATIC

1. Install MetaMask and create a new wallet
2. Get your wallet address
3. Visit [Polygon Amoy Faucet](https://faucet.polygon.technology/)
4. Request test MATIC tokens
5. Wait for tokens to arrive in your wallet

### 3. Deploy Smart Contracts

Compile the contracts:

```bash
npm run compile
```

Deploy to Polygon Amoy testnet:

```bash
npm run deploy
```

The deployment script will:
- Deploy GCWAN Token contract
- Deploy NFT Collection contract  
- Deploy Staking contract
- Mint sample NFTs to your wallet
- Update the frontend configuration
- Save contract addresses to `contract-addresses.json`

### 4. Start the Application

```bash
npm run dev
```

Visit `http://localhost:3000` to see your deployed application!

## 🎯 Testing the Deployment

### 1. Connect Wallet
- Click "Connect MetaMask"
- Approve the connection
- Switch to Polygon Amoy testnet when prompted

### 2. Verify NFTs
- Go to "NFT Gallery" tab
- You should see 4 NFTs (one of each rarity)
- These were automatically minted during deployment

### 3. Test Staking
- Select some NFTs in the gallery
- Go to "Staking Arena" tab
- Choose staking duration
- Click "Stake NFTs"
- Wait a few seconds for transaction confirmation

### 4. Check Rewards
- Staked NFTs will appear in the "Active Stakings" section
- Rewards will accumulate over time
- Click "Withdraw" to claim your GCWAN tokens

## 🔍 Contract Verification (Optional)

To verify your contracts on Polygonscan:

1. Get an API key from [Polygonscan](https://amoy.polygonscan.com/)
2. Add it to your `.env` file
3. Run verification:

```bash
npx hardhat verify --network polygon_amoy <CONTRACT_ADDRESS> "Constructor Arg 1" "Constructor Arg 2"
```

## 📊 Contract Addresses

After deployment, your contract addresses will be saved in:
- `contract-addresses.json` (for reference)
- `src/lib/web3.ts` (automatically updated)

Example output:
```json
{
  "GCWAN_TOKEN": "0x1234567890123456789012345678901234567890",
  "NFT_COLLECTION": "0x2345678901234567890123456789012345678901",
  "STAKING_CONTRACT": "0x3456789012345678901234567890123456789012",
  "NETWORK": "polygon_amoy",
  "DEPLOYER": "0xabcdef123456789012345678901234567890abcd",
  "DEPLOYMENT_TIME": "2024-01-01T12:00:00.000Z"

"to verify contracts on Polygonscan, run:
npx hardhat verify --network polygon_amoy 0xca0195072Fc8cd7B8174BEFB01baFD827674b1eB
npx hardhat verify --network polygon_amoy 0xc86F8F320c3E7BD586A08bCe0922C61520296990
npx hardhat verify --network polygon_amoy 0x346D28153335E64e179D69627297415f8212f3E9 "0xc86F8F320c3E7BD586A08bCe0922C61520296990" "0xca0195072Fc8cd7B8174BEFB01baFD827674b1eB"
}
```

## 🛠️ Local Development

For testing without spending real gas:

1. Start local Hardhat node:
   ```bash
   npm run node
   ```

2. Deploy to local network:
   ```bash
   npm run deploy:local
   ```

3. Add localhost to MetaMask:
   - Network Name: Localhost 8545
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 31337
   - Currency Symbol: ETH

## 🚨 Troubleshooting

### "Insufficient funds" error
- Make sure you have MATIC tokens in your wallet
- Check gas prices on Polygon Amoy
- Try again when gas prices are lower

### "Transaction failed" error
- Check the contract deployment logs
- Verify your private key is correct
- Ensure you're on the right network

### "Network not found" error
- Make sure MetaMask is on Polygon Amoy testnet
- Click "Add Network" in MetaMask with these settings:
  - Network Name: Polygon Amoy Testnet
  - RPC URL: https://rpc-amoy.polygon.technology
  - Chain ID: 80002
  - Currency Symbol: MATIC

### "No NFTs found" message
- The deployment should have minted NFTs automatically
- Check the deployment logs for any errors
- Try refreshing the page and reconnecting your wallet

## 📈 Gas Costs

Deployment costs approximately:
- GCWAN Token: ~0.01 MATIC
- NFT Collection: ~0.02 MATIC  
- Staking Contract: ~0.03 MATIC
- Sample NFT mints: ~0.01 MATIC
- **Total**: ~0.07 MATIC

User transactions:
- Stake NFTs: ~0.001 MATIC per transaction
- Unstake NFTs: ~0.001 MATIC per transaction
- Claim rewards: ~0.001 MATIC per transaction

## 🔐 Security Notes

- This is a testnet application for demonstration purposes
- Smart contracts are not audited - use at your own risk
- Never use mainnet funds or valuable NFTs
- Keep your private keys secure and never commit them to git

## 🎉 Success!

If you've completed all steps, you now have:
✅ A working NFT staking game on Polygon Amoy testnet
✅ 4 sample NFTs with different rarities
✅ A functional staking mechanism with 5% APY
✅ A beautiful anime-inspired UI
✅ Real-time reward tracking

Happy staking! 🎮