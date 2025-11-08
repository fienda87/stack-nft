# 🎯 Visual User Flow - GCWAN Staking Arena

## 📊 **User Journey Flowchart**

```
┌─────────────────┐
│   Visit Website │
│   localhost:3000│
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│  Connect Wallet │
│   (MetaMask)    │
└─────────┬───────┘
          │
          ▼
┌─────────────────┐
│ Switch Network  │
│ Polygon Amoy    │
└─────────┬───────┘
          │
          ▼
    ┌─────────────┐
    │ Get NFTs?   │
    └─────┬───────┘
          │
    ┌─────┴─────┐
    │           │
    ▼           ▼
┌─────────┐ ┌─────────────┐
│ Demo    │ │ Mint Packs  │
│ Mode    │ │ (Pay GCWAN) │
└────┬────┘ └──────┬──────┘
     │             │
     ▼             ▼
┌─────────┐   ┌─────────────┐
│ 4 Free  │   │ Random NFTs │
│ NFTs    │   │ Based on    │
│ Given   │   │ Pack Odds   │
└────┬────┘   └──────┬──────┘
     │                │
     └──────┬─────────┘
            │
            ▼
    ┌─────────────┐
    │ NFT Gallery │
    │ View Collection│
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ Select NFTs │
    │ Click Cards │
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ Staking     │
    │ Arena       │
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ Set Duration│
    │ 1day-1year  │
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ Confirm     │
    │ Transaction │
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ NFTs Staked │
    │ Earning     │
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ Rewards     │
    │ Accumulate  │
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ Withdraw    │
    │ Earnings    │
    └──────┬──────┘
           │
           ▼
    ┌─────────────┐
    │ GCWAN in    │
    │ Wallet      │
    └─────────────┘
```

## 🎮 **NFT Acquisition Paths**

### **Path 1: Demo Mode (Current)**
```
Deploy Contracts → Auto-Mint 4 NFTs → User Gets Free NFTs
```

### **Path 2: Minting Packs (Future)**
```
Get GCWAN → Buy Pack → Random NFT → Add to Collection
```

### **Path 3: Marketplace (Future)**
```
Browse NFTs → Make Offer → Trade with Players → Expand Collection
```

## 💰 **Token Economy Flow**

```
┌─────────────┐    Stake    ┌─────────────┐    Earn    ┌─────────────┐
│    NFTs     │ ──────────→ │   Time      │ ────────→ │  GCWAN      │
│  (Assets)   │             │   (Lock)    │            │ (Rewards)   │
└─────────────┘             └─────────────┘            └─────────────┘
      ▲                                                    │
      │                                                    ▼
      │                                              ┌─────────────┐
      │                                              │   Use for   │
      │                                              │  Minting    │
      │                                              │   Packs     │
      │                                              └─────────────┘
      │                                                    │
      └────────────────────────────────────────────────────┘
```

## 🎯 **Decision Points for Users**

### **1. Getting Started**
```
New User arrives
    │
    ├─► "I want to try free" → Demo Mode → Get 4 free NFTs
    │
    ├─► "I want to invest" → Buy GCWAN → Mint packs
    │
    └─► "I want to trade" → Go to marketplace → Buy specific NFTs
```

### **2. Staking Strategy**
```
Have NFTs
    │
    ├─► "Safe earnings" → Stake Normal NFTs long-term
    │
    ├─► "High risk/reward" → Stake Legendary NFTs
    │
    └─► "Balanced approach" → Mix of different rarities
```

### **3. Duration Choice**
```
Ready to stake
    │
    ├─► "Test the waters" → 1-7 days
    │
    ├─► "Medium term" → 1-3 months
    │
    └─► "Maximum rewards" → 1 year
```

## 🎨 **Visual UI Flow**

### **Screen Navigation**
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Landing   │ →  │   Gallery   │ →  │   Staking   │ →  │  Rewards    │
│   Page      │    │    Tab      │    │   Arena     │    │  Page       │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │                   │
       ▼                   ▼                   ▼                   ▼
   Dashboard          NFT Cards         Staking UI        Transaction
   Overview          Selection         Controls          History
```

### **Component Interaction**
```
NFT Card Component:
┌─────────────────┐
│ 🎌 Sakura       │ ← Click to select
│ Warrior         │
│                 │
│ [RARE] 25/day   │ ← Rarity badge
│ 2x night bonus  │ ← Special ability
│                 │
│ ┌─────────────┐ │ ← Staked indicator
│ │ Currently   │ │
│ │ Staked      │ │
│ └─────────────┘ │
└─────────────────┘
         │
         ▼
    Selected State:
┌─────────────────┐
│ 🎌 Sakura       │ ← Purple ring
│ Warrior         │
│                 │
│ ✓ Selected      │ ← Checkmark
│                 │
│ Ready to Stake  │ ← Status text
└─────────────────┘
```

## 🎪 **User States**

### **State 1: Newcomer**
```
Wallet: Not connected
NFTs: 0
GCWAN: 0
Experience: Beginner
Goal: Learn basics
```

### **State 2: Collector**
```
Wallet: Connected
NFTs: 1-10
GCWAN: 100-1000
Experience: Intermediate
Goal: Build collection
```

### **State 3: Investor**
```
Wallet: Connected
NFTs: 10-50
GCWAN: 1000-10000
Experience: Advanced
Goal: Maximize returns
```

### **State 4: Whale**
```
Wallet: Connected
NFTs: 50+
GCWAN: 10000+
Experience: Expert
Goal: Dominate market
```

## 🎮 **Game Loops**

### **Core Loop**
```
Acquire NFTs → Stake NFTs → Earn Rewards → Use Rewards → More NFTs
     ↑                                                           ↓
     └─────────────────────── Repeat Cycle ──────────────────────┘
```

### **Progression Loop**
```
Start Small → Learn Mechanics → Optimize Strategy → Expand Collection
      ↓              ↓                ↓                ↓
   1 NFT         5 NFTs          10+ NFTs        Full Set
   Basic         Intermediate     Advanced        Master
```

### **Engagement Loop**
```
Daily Check-in → Claim Rewards → Reinvest → Grow Collection → Status
```

## 🎯 **Success Metrics**

### **User Engagement**
- Daily Active Users
- Average Session Time
- NFTs Staked per User
- Retention Rate

### **Economic Health**
- Total GCWAN Staked
- Reward Distribution
- Marketplace Volume
- Token Velocity

### **Game Balance**
- NFT Distribution
- Rarity Balance
- Earning Fairness
- Strategy Depth

---

This visual guide helps users understand the complete journey from their first visit to becoming advanced players in the GCWAN Staking Arena ecosystem! 🚀