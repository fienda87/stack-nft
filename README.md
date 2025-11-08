# 🎮 **NFT Staking Game - Windows 98 Edition**

> Sebuah aplikasi NFT Staking Game dengan tema retro Windows 98 yang dibangun dengan Next.js 15, TypeScript, dan Web3 technologies.

![Windows 98 NFT Game](https://img.shields.io/badge/Style-Windows%2098-008080?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Web3](https://img.shields.io/badge/Web3-Polygon-purple?style=for-the-badge&logo=ethereum)

---

## 🎯 **Tentang Project**

NFT Staking Game adalah aplikasi Web3 yang memungkinkan pengguna untuk:
- **Mint NFT** dengan berbagai rarity (Normal, Rare, Epic, Legendary)
- **Stake NFT** untuk mendapatkan reward token GCWAN
- **Collect & Trade** NFT dengan tema anime yang unik
- **Experience** nostalgia Windows 98 dengan modern Web3 technology

### 🌟 **Fitur Utama**

- ✨ **Windows 98 Retro UI** - Interface klasik dengan teknologi modern
- 🎨 **6 Unique NFT Characters** - Anime-style artwork dengan special abilities
- 💰 **Flexible Staking** - 1 jam hingga 7 hari dengan reward calculation real-time
- 🔐 **Secure Web3 Integration** - MetaMask wallet integration
- 📱 **Fully Responsive** - Desktop, tablet, dan mobile friendly
- 🎓 **Interactive Tutorial** - Onboarding untuk pengguna baru
- 🛡️ **Error Handling** - Comprehensive error boundary dan user feedback

---

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+
- MetaMask browser extension
- Git

### **Installation**

```bash
# Clone repository
git clone https://github.com/yourusername/nft-staking-game.git
cd nft-staking-game

# Install dependencies
npm install

# Start development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

### **Setup MetaMask**

1. Install MetaMask extension
2. Add Polygon Amoy Testnet:
   - Network Name: Polygon Amoy Testnet
   - RPC URL: https://rpc-amoy.polygon.technology
   - Chain ID: 80001
   - Currency Symbol: MATIC
3. Get test MATIC from [faucet](https://faucet.polygon.technology/)

---

## 🎮 **How to Play**

### **1. Connect Wallet**
- Klik "Connect MetaMask" button
- Approve connection di MetaMask
- Wallet Anda akan terhubung

### **2. Mint NFT**
- Pergi ke tab "Mint NFTs"
- Pilih rarity yang diinginkan
- Klik "Mint NFT" dan approve transaksi

### **3. Stake NFT**
- Pergi ke tab "Staking Arena"
- Pilih NFT yang ingin di-stake
- Tentukan durasi staking (1 jam - 7 hari)
- Klik "Stake Selected NFTs"

### **4. Earn Rewards**
- NFT yang di-stake akan menghasilkan GCWAN tokens
- Reward rate tergantung pada rarity NFT
- Claim rewards kapan saja

---

## 🎨 **NFT Collection**

### **Normal Tier**
- 📚 **Sakura Warrior** - Scholarly combat spirit
- 💰 Daily Reward: 10 GCWAN

### **Rare Tier**
- 🌙 **Moonlight Samurai** - Urban warrior dengan night bonus
- 💰 Daily Reward: 25 GCWAN
- ⚡ Special: 2x rewards malam hari

### **Epic Tier**
- 🦋 **Dragon Empress** - Mystical powers dengan butterfly luck
- 💰 Daily Reward: 50 GCWAN
- ⚡ Special: 3x weekend bonus

- 👔 **Noble Scholar** - Elegant dengan knowledge multiplier
- 💰 Daily Reward: 50 GCWAN
- ⚡ Special: 3x weekend bonus

### **Legendary Tier**
- 👑 **Celestial Guardian** - Ancient power dan wisdom
- 💰 Daily Reward: 100 GCWAN
- ⚡ Special: 5x all rewards + staking bonus

- 🦹 **Dark Throne Ruler** - Dark powers dan midnight supremacy
- 💰 Daily Reward: 100 GCWAN
- ⚡ Special: 5x all rewards + dark power bonus

---

## 🏗️ **Project Structure**

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Main game interface
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React Components
│   ├── ui/               # shadcn/ui components
│   ├── NFTCard.tsx       # NFT display card
│   ├── NFTMinting.tsx    # Minting interface
│   └── RetroWindow.tsx   # Windows 98 style window
├── lib/                  # Utilities
│   ├── web3.ts          # Web3 configuration
│   ├── nft-artwork.ts   # NFT data & metadata
│   └── security.ts      # Security utilities
├── hooks/               # Custom Hooks
│   └── useWeb3.ts      # Web3 state management
└── styles/             # Styles
    └── windows-98.css  # Windows 98 retro styles
```

---

## 🛠️ **Development**

### **Available Scripts**

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript checking

# Testing
npm run test         # Run tests
npm run test:watch   # Watch mode testing
npm run test:coverage # Coverage report
```

### **Environment Variables**

Copy `.env.example` ke `.env.local`:

```env
NEXT_PUBLIC_CHAIN_ID=80001
NEXT_PUBLIC_RPC_URL=https://rpc-amoy.polygon.technology
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
NEXTAUTH_SECRET=your-secret-key
```

---

## 📚 **Documentation**

### **📖 Panduan Lengkap**
- [Development Guide](./docs/DEVELOPMENT_GUIDE.md) - Panduan pengembangan lengkap
- [NFT Management](./docs/NFT_MANAGEMENT_GUIDE.md) - Cara menambah NFT baru
- [Maintenance Guide](./docs/MAINTENANCE_GUIDE.md) - Maintenance dan troubleshooting
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md) - Deployment ke production

### **🎯 Quick Guides**

#### **Menambah NFT Baru**
```typescript
// src/lib/nft-artwork.ts
{
  id: 'nft-baru',
  name: 'Nama NFT Baru',
  rarity: 'rare',
  imageUrl: '/images/nfts/nft-baru.jpg',
  dailyReward: 30,
  specialAbility: 'Deskripsi kemampuan khusus'
}
```

#### **Custom Rarity**
- **Normal**: 10-25 GCWAN/hari
- **Rare**: 25-45 GCWAN/hari  
- **Epic**: 45-75 GCWAN/hari
- **Legendary**: 75-150 GCWAN/hari

---

## 🚀 **Deployment**

### **Production Deployment**

```bash
# Build application
npm run build

# Start with PM2
pm2 start ecosystem.config.js

# Setup Nginx reverse proxy
sudo nginx -t && sudo systemctl reload nginx
```

### **Docker Deployment**

```bash
# Build and run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f
```

### **Environment Setup**

| Environment | Chain ID | RPC URL |
|-------------|----------|---------|
| Development | 31337    | Localhost |
| Testnet     | 80001    | Polygon Amoy |
| Mainnet     | 137      | Polygon Mainnet |

---

## 🔧 **Configuration**

### **Smart Contract Configuration**

```typescript
// src/lib/contracts.ts
export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS
export const CHAIN_ID = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || '80001')
```

### **Network Configuration**

```typescript
// src/lib/web3.ts
const config = createConfig({
  chains: [polygonAmoy],
  connectors: [
    injected(),
    metaMask(),
    walletConnect()
  ],
  publicClient,
  webSocketPublicClient
})
```

---

## 🧪 **Testing**

### **Unit Tests**
```bash
# Run all tests
npm run test

# Run specific test
npm run test -- NFTCard.test.tsx

# Watch mode
npm run test:watch
```

### **Integration Tests**
```bash
# Test Web3 integration
npm run test:web3

# Test contract interaction
npm run test:contract
```

### **E2E Tests**
```bash
# Run E2E tests
npm run test:e2e

# Generate coverage report
npm run test:coverage
```

---

## 🔐 **Security**

### **Smart Contract Security**
- ✅ Audited by [Security Firm]
- ✅ Multi-signature wallet
- ✅ Time locks for critical functions
- ✅ Test coverage > 90%

### **Frontend Security**
- ✅ Input sanitization
- ✅ XSS prevention
- ✅ HTTPS only
- ✅ Content Security Policy

### **Best Practices**
- Never commit private keys
- Use environment variables for secrets
- Regular security audits
- Keep dependencies updated

---

## 📊 **Performance**

### **Optimization Features**
- ⚡ Lazy loading untuk images
- ⚡ Code splitting dengan Next.js
- ⚡ Image optimization
- ⚡ Caching strategies
- ⚡ Bundle size optimization

### **Metrics**
- 🚀 First Contentful Paint: < 1.5s
- 🚀 Largest Contentful Paint: < 2.5s
- 🚀 Cumulative Layout Shift: < 0.1
- 🚀 First Input Delay: < 100ms

---

## 🤝 **Contributing**

### **How to Contribute**

1. **Fork** repository
2. **Create** feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** Pull Request

### **Development Guidelines**

- Follow TypeScript strict mode
- Use ESLint + Prettier
- Write tests for new features
- Update documentation
- Use semantic commit messages

### **Code Style**

```typescript
// ✅ Good
const getNFTById = (id: string): NFT | undefined => {
  return NFT_ARTWORK.find(nft => nft.id === id)
}

// ❌ Bad
function getnftbyid(id) {
  return NFT_ARTWORK.find(nft => nft.id === id)
}
```

---

## 🐛 **Troubleshooting**

### **Common Issues**

#### **MetaMask Connection Failed**
```bash
# Clear cache
rm -rf .next
npm run dev
```

#### **NFT Images Not Loading**
- Check image URLs
- Verify CORS settings
- Test image accessibility

#### **Staking Not Working**
- Check smart contract connection
- Verify network settings
- Check user permissions

### **Get Help**

- 📖 [Documentation](./docs/)
- 🐛 [Report Issues](https://github.com/yourusername/nft-staking-game/issues)
- 💬 [Discord Community](https://discord.gg/yourserver)
- 📧 [Email Support](mailto:support@yourdomain.com)

---

## 📄 **License**

MIT License - see [LICENSE](LICENSE) file for details.

---

## 🙏 **Acknowledgments**

- [Next.js](https://nextjs.org/) - React framework
- [Wagmi](https://wagmi.sh/) - Web3 React hooks
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Polygon](https://polygon.technology/) - Blockchain infrastructure

---

## 📞 **Contact**

- **Project Lead**: [Your Name](mailto:your.email@example.com)
- **Twitter**: [@yourhandle](https://twitter.com/yourhandle)
- **Discord**: [Your Server](https://discord.gg/yourserver)
- **Website**: [yourdomain.com](https://yourdomain.com)

---

<div align="center">

**🎮 Happy Staking! 🎮**

Made with ❤️ by the NFT Staking Game Team

</div># stack-nft
# stack-nft
