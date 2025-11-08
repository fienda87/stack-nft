// NFT Artwork configuration using provided anime images
export interface NFTArtwork {
  id: string
  name: string
  rarity: 'normal' | 'rare' | 'epic' | 'legendary'
  imageUrl: string
  thumbnailUrl: string
  description: string
  specialAbility: string
  dailyReward: number
  backgroundGradient: string
  frameColor: string
  glowEffect: string
}

export const NFT_ARTWORK: NFTArtwork[] = [
  {
    id: 'sakura-warrior',
    name: 'Sakura Warrior',
    rarity: 'normal',
    imageUrl: 'https://z-cdn-media.chatglm.cn/files/16112e68-bda5-404e-94c6-95bca3ff18f2_WhatsApp%20Image%202024-06-30%20at%2002.30.39_4161e686.jpg?auth_key=1793319417-7f8f0902b24e425f9593d01cb8cdabe6-0-a88d66b4bde83c38e0877c3d280308ce',
    thumbnailUrl: 'https://z-cdn-media.chatglm.cn/files/16112e68-bda5-404e-94c6-95bca3ff18f2_WhatsApp%20Image%202024-06-30%20at%2002.30.39_4161e686.jpg?auth_key=1793319417-7f8f0902b24e425f9593d01cb8cdabe6-0-a88d66b4bde83c38e0877c3d280308ce',
    description: 'A graceful warrior surrounded by ancient wisdom, embodying the spirit of scholarly combat.',
    specialAbility: 'Basic income generation + 10% bonus during study sessions',
    dailyReward: 10,
    backgroundGradient: 'from-gray-600 to-gray-800',
    frameColor: 'border-gray-400',
    glowEffect: 'shadow-gray-400/20'
  },
  {
    id: 'moonlight-samurai',
    name: 'Moonlight Samurai',
    rarity: 'rare',
    imageUrl: 'https://z-cdn-media.chatglm.cn/files/71a432ca-f512-4187-a898-aeb5151ffd35_WhatsApp%20Image%202024-06-30%20at%2002.38.06_6bd9a7c3.jpg?auth_key=1793319417-600bc5edd48d41699f9acf9b1143861b-0-648011cc0048ce0dad44e4dfaf6ca164',
    thumbnailUrl: 'https://z-cdn-media.chatglm.cn/files/71a432ca-f512-4187-a898-aeb5151ffd35_WhatsApp%20Image%202024-06-30%20at%2002.38.06_6bd9a7c3.jpg?auth_key=1793319417-600bc5edd48d41699f9acf9b1143861b-0-648011cc0048ce0dad44e4dfaf6ca164',
    description: 'A modern samurai navigating the urban landscape with traditional honor and contemporary style.',
    specialAbility: '2x rewards during night hours (8PM - 6AM)',
    dailyReward: 25,
    backgroundGradient: 'from-blue-600 to-blue-800',
    frameColor: 'border-blue-400',
    glowEffect: 'shadow-blue-400/30'
  },
  {
    id: 'dragon-empress',
    name: 'Dragon Empress',
    rarity: 'epic',
    imageUrl: 'https://z-cdn-media.chatglm.cn/files/1505a001-616c-4df6-bd89-873436924820_WhatsApp%20Image%202024-07-02%20at%2001.44.40_7106e026.jpg?auth_key=1793319417-90ff69d33a434b5381ffa1d1e3355d1f-0-4338ed3e04ee6a946fbd517f31b3d975',
    thumbnailUrl: 'https://z-cdn-media.chatglm.cn/files/1505a001-616c-4df6-bd89-873436924820_WhatsApp%20Image%202024-07-02%20at%2001.44.40_7106e026.jpg?auth_key=1793319417-90ff69d33a434b5381ffa1d1e3355d1f-0-4338ed3e04ee6a946fbd517f31b3d975',
    description: 'A mystical empress commanding the power of ancient dragons, surrounded by magical butterflies.',
    specialAbility: '3x weekend bonus + butterfly luck multiplier',
    dailyReward: 50,
    backgroundGradient: 'from-purple-600 to-purple-800',
    frameColor: 'border-purple-400',
    glowEffect: 'shadow-purple-400/40'
  },
  {
    id: 'celestial-guardian',
    name: 'Celestial Guardian',
    rarity: 'legendary',
    imageUrl: 'https://z-cdn-media.chatglm.cn/files/2ed183ea-c5c1-420d-aeaf-103816850175_WhatsApp%20Image%202024-07-02%20at%2001.44.50_260636dc.jpg?auth_key=1793319417-1cef4bc6796645a9a4fd1d3586c9cd74-0-b287b906f941c8f6bdd5615922ffd7d0',
    thumbnailUrl: 'https://z-cdn-media.chatglm.cn/files/2ed183ea-c5c1-420d-aeaf-103816850175_WhatsApp%20Image%202024-07-02%20at%2001.44.50_260636dc.jpg?auth_key=1793319417-1cef4bc6796645a9a4fd1d3586c9cd74-0-b287b906f941c8f6bdd5615922ffd7d0',
    description: 'A legendary guardian with mystical markings, embodying ancient power and wisdom.',
    specialAbility: '5x all rewards + bonus for staking with others + master of fortune',
    dailyReward: 100,
    backgroundGradient: 'from-yellow-600 to-orange-600',
    frameColor: 'border-yellow-400',
    glowEffect: 'shadow-yellow-400/50'
  },
  {
    id: 'dark-throne',
    name: 'Dark Throne Ruler',
    rarity: 'legendary',
    imageUrl: 'https://z-cdn-media.chatglm.cn/files/634241dd-d993-4243-976d-aa1118f02911_WhatsApp%20Image%202024-07-09%20at%2001.18.02_17be3d5a.jpg?auth_key=1793319417-d99d3663f8454e228eba768b88724cdb-0-7c96825702e25992f717248fbb8922ed',
    thumbnailUrl: 'https://z-cdn-media.chatglm.cn/files/634241dd-d993-4243-976d-aa1118f02911_WhatsApp%20Image%202024-07-09%20at%2001.18.02_17be3d5a.jpg?auth_key=1793319417-d99d3663f8454e228eba768b88724cdb-0-7c96825702e25992f717248fbb8922ed',
    description: 'A powerful ruler seated on the dark throne, commanding demonic forces and dark magic.',
    specialAbility: '5x all rewards + dark power bonus + midnight supremacy',
    dailyReward: 100,
    backgroundGradient: 'from-red-600 to-red-800',
    frameColor: 'border-red-400',
    glowEffect: 'shadow-red-400/50'
  },
  {
    id: 'noble-scholar',
    name: 'Noble Scholar',
    rarity: 'epic',
    imageUrl: 'https://z-cdn-media.chatglm.cn/files/44b28c87-791e-4825-b263-bce825ae7c61_WhatsApp%20Image%202024-07-10%20at%2001.30.20_c6b009bb.jpg?auth_key=1793319417-5af7649b8ec54f0991df7a6ee0472f8f-0-2e4133244374136ab7ed1760489a0b6d',
    thumbnailUrl: 'https://z-cdn-media.chatglm.cn/files/44b28c87-791e-4825-b263-bce825ae7c61_WhatsApp%20Image%202024-07-10%20at%2001.30.20_c6b009bb.jpg?auth_key=1793319417-5af7649b8ec54f0991df7a6ee0472f8f-0-2e4133244374136ab7ed1760489a0b6d',
    description: 'An elegant noble scholar with refined taste and sophisticated demeanor.',
    specialAbility: '3x weekend bonus + knowledge multiplier + elegant aura',
    dailyReward: 50,
    backgroundGradient: 'from-indigo-600 to-indigo-800',
    frameColor: 'border-indigo-400',
    glowEffect: 'shadow-indigo-400/40'
  }
]

// Helper functions for NFT artwork
export const getNFTArtwork = (id: string): NFTArtwork | undefined => {
  return NFT_ARTWORK.find(artwork => artwork.id === id)
}

export const getNFTArtworkByRarity = (rarity: string): NFTArtwork[] => {
  return NFT_ARTWORK.filter(artwork => artwork.rarity === rarity)
}

export const getRandomNFTArtwork = (rarity?: string): NFTArtwork => {
  const filteredArtwork = rarity 
    ? NFT_ARTWORK.filter(artwork => artwork.rarity === rarity)
    : NFT_ARTWORK
  
  return filteredArtwork[Math.floor(Math.random() * filteredArtwork.length)]
}

export const getRarityColor = (rarity: string): string => {
  switch (rarity) {
    case 'normal': return 'bg-gray-500'
    case 'rare': return 'bg-blue-500'
    case 'epic': return 'bg-purple-500'
    case 'legendary': return 'bg-yellow-500'
    default: return 'bg-gray-500'
  }
}

export const getRarityGradient = (rarity: string): string => {
  switch (rarity) {
    case 'normal': return 'from-gray-600 to-gray-800'
    case 'rare': return 'from-blue-600 to-blue-800'
    case 'epic': return 'from-purple-600 to-purple-800'
    case 'legendary': return 'from-yellow-600 to-orange-600'
    default: return 'from-gray-600 to-gray-800'
  }
}

export const getRarityFrame = (rarity: string): string => {
  switch (rarity) {
    case 'normal': return 'border-gray-400'
    case 'rare': return 'border-blue-400'
    case 'epic': return 'border-purple-400'
    case 'legendary': return 'border-yellow-400'
    default: return 'border-gray-400'
  }
}

export const getRarityGlow = (rarity: string): string => {
  switch (rarity) {
    case 'normal': return 'shadow-gray-400/20'
    case 'rare': return 'shadow-blue-400/30'
    case 'epic': return 'shadow-purple-400/40'
    case 'legendary': return 'shadow-yellow-400/50'
    default: return 'shadow-gray-400/20'
  }
}