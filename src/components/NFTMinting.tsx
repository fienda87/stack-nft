'use client'

import { useState } from 'react'
import { RetroCard, RetroButton, RetroPanel, RetroSelect, RetroAlert } from '@/components/ui/retro-components'
import { Loader2, Sparkles, Coins, ShoppingBag } from 'lucide-react'
import { useWeb3 } from '@/hooks/useWeb3'

interface NFTPack {
  id: string
  name: string
  price: number
  guaranteedRarity: string
  chanceLegendary: number
  description: string
  icon: string
}

export function NFTMinting() {
  const [selectedPack, setSelectedPack] = useState<string>('')
  const [quantity, setQuantity] = useState(1)
  const [isMinting, setIsMinting] = useState(false)
  
  const { isConnected, address, balance } = useWeb3()

  const nftPacks: NFTPack[] = [
    {
      id: 'starter',
      name: 'Starter Pack',
      price: 50,
      guaranteedRarity: 'Normal',
      chanceLegendary: 1,
      description: 'Perfect for beginners! Guaranteed 1 Normal NFT with a chance for higher rarities.',
      icon: '🌱'
    },
    {
      id: 'adventurer',
      name: 'Adventurer Pack',
      price: 150,
      guaranteedRarity: 'Rare',
      chanceLegendary: 5,
      description: 'For the brave adventurers! Guaranteed 1 Rare NFT with better chances for Epic and Legendary.',
      icon: '⚔️'
    },
    {
      id: 'master',
      name: 'Master Pack',
      price: 500,
      guaranteedRarity: 'Epic',
      chanceLegendary: 15,
      description: 'Only for true masters! Guaranteed 1 Epic NFT with high chance for Legendary.',
      icon: '👑'
    },
    {
      id: 'legendary',
      name: 'Legendary Chest',
      price: 1500,
      guaranteedRarity: 'Legendary',
      chanceLegendary: 100,
      description: 'The ultimate treasure! Guaranteed 1 Legendary NFT plus bonus random NFTs.',
      icon: '💎'
    }
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Normal': return 'bg-gray-500'
      case 'Rare': return 'bg-blue-500'
      case 'Epic': return 'bg-purple-500'
      case 'Legendary': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  const handleMint = async () => {
    if (!selectedPack || !isConnected) return
    
    setIsMinting(true)
    try {
      // TODO: Implement minting logic
      console.log(`Minting ${quantity}x ${selectedPack} pack`)
      // await mintNFTPack(selectedPack, quantity)
    } catch (error) {
      console.error('Minting failed:', error)
    } finally {
      setIsMinting(false)
    }
  }

  const selectedPackData = nftPacks.find(pack => pack.id === selectedPack)
  const totalPrice = selectedPackData ? selectedPackData.price * quantity : 0

  if (!isConnected) {
    return (
      <RetroPanel title="Wallet Connection Required">
        <div className="text-center py-8">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-lg font-bold mb-2">Connect Your Wallet</h3>
          <p className="text-sm mb-4">Connect your MetaMask wallet to mint NFTs</p>
        </div>
      </RetroPanel>
    )
  }

  return (
    <div className="space-y-4">
      {/* Pack Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
        {nftPacks.map((pack) => (
          <RetroCard 
            key={pack.id}
            className={`cursor-pointer ${
              selectedPack === pack.id ? 'ring-2 ring-purple-400' : ''
            }`}
            title={pack.name}
            onClick={() => setSelectedPack(pack.id)}
          >
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <div className="text-2xl mb-2">{pack.icon}</div>
                <div className={`px-2 py-1 text-xs font-bold ${getRarityColor(pack.guaranteedRarity)} text-white`}>
                  {pack.guaranteedRarity}
                </div>
              </div>
              <h3 className="text-sm font-bold">{pack.name}</h3>
              <p className="text-xs text-gray-600">{pack.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Price:</span>
                <span className="text-sm font-bold text-green-600">{pack.price} GCWAN</span>
              </div>
              {pack.chanceLegendary > 0 && (
                <div className="text-xs text-yellow-600">
                  {pack.chanceLegendary}% chance for Legendary!
                </div>
              )}
            </div>
          </RetroCard>
        ))}
      </div>

      {/* Minting Controls */}
      {selectedPack && (
        <RetroPanel title={`Mint ${selectedPackData?.name}`}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Quantity</label>
                <RetroSelect
                  value={quantity.toString()}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                >
                  {[1, 2, 3, 5, 10].map(num => (
                    <option key={num} value={num.toString()}>
                      {num} {num === 1 ? 'Pack' : 'Packs'}
                    </option>
                  ))}
                </RetroSelect>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold">Total Cost</label>
                <div className="flex items-center gap-2 p-2 bg-black/10 rounded border-2 border-gray-400">
                  <Coins className="w-4 h-4 text-yellow-600" />
                  <span className="font-bold text-lg">{totalPrice} GCWAN</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Your Balance:</span>
                <span className="font-bold">{parseFloat(balance?.formatted || '0').toFixed(2)} GCWAN</span>
              </div>
              {totalPrice > parseFloat(balance?.formatted || '0') && (
                <RetroAlert type="error" message={`Insufficient balance! You need ${totalPrice - parseFloat(balance?.formatted || '0')} more GCWAN.`} />
              )}
            </div>

            <RetroButton 
              onClick={handleMint}
              disabled={isMinting || totalPrice > parseFloat(balance?.formatted || '0')}
              className="w-full win98-accent-2"
            >
              {isMinting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Minting...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Mint {quantity} {quantity === 1 ? 'Pack' : 'Packs'}
                </>
              )}
            </RetroButton>
          </div>
        </RetroPanel>
      )}

      {/* How to Get GCWAN */}
      <RetroPanel title="How to Get GCWAN Tokens">
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-black/10 rounded-lg border-2 border-gray-400">
              <div className="text-2xl mb-2">🎮</div>
              <h4 className="font-bold mb-1">Stake NFTs</h4>
              <p className="text-xs text-gray-600">Earn GCWAN by staking your NFTs</p>
            </div>
            <div className="text-center p-4 bg-black/10 rounded-lg border-2 border-gray-400">
              <div className="text-2xl mb-2">💰</div>
              <h4 className="font-bold mb-1">Buy on DEX</h4>
              <p className="text-xs text-gray-600">Purchase on decentralized exchanges</p>
            </div>
            <div className="text-center p-4 bg-black/10 rounded-lg border-2 border-gray-400">
              <div className="text-2xl mb-2">🎁</div>
              <h4 className="font-bold mb-1">Airdrops</h4>
              <p className="text-xs text-gray-600">Participate in community events</p>
            </div>
          </div>
        </div>
      </RetroPanel>
    </div>
  )
}