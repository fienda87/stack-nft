'use client'

import { useState } from 'react'
import { RetroCard, RetroButton } from '@/components/ui/retro-components'
import { Shield, Star, Zap, Crown, ExternalLink, Loader2 } from 'lucide-react'
import { NFTArtwork, getRarityColor, getRarityGradient, getRarityFrame, getRarityGlow } from '@/lib/nft-artwork'
import { cn } from '@/lib/utils'

interface NFTCardProps {
  artwork: NFTArtwork
  tokenId?: bigint
  staked?: boolean
  selected?: boolean
  onSelect?: (e?: React.MouseEvent) => void
  onUnstake?: (e?: React.MouseEvent) => void
  loading?: boolean
  showActions?: boolean
  className?: string
}

export function NFTCard({ 
  artwork, 
  tokenId, 
  staked = false, 
  selected = false, 
  onSelect, 
  onUnstake,
  loading = false,
  showActions = true,
  className 
}: NFTCardProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'normal': return <Shield className="w-4 h-4" />
      case 'rare': return <Star className="w-4 h-4" />
      case 'epic': return <Zap className="w-4 h-4" />
      case 'legendary': return <Crown className="w-4 h-4" />
      default: return <Shield className="w-4 h-4" />
    }
  }

  const handleImageError = () => {
    setImageError(true)
    setImageLoading(false)
  }

  const handleImageLoad = () => {
    setImageLoading(false)
  }

  return (
    <RetroCard 
      className={cn(
        'relative overflow-hidden cursor-pointer',
        selected && 'ring-4 ring-purple-400 ring-opacity-50',
        staked && 'opacity-75',
        loading && 'pointer-events-none',
        className
      )}
      title={artwork.name}
    >
      {/* Rarity indicator */}
      <div className="absolute top-2 right-2 z-10">
        <div className={cn(
          'px-2 py-1 text-xs font-bold flex items-center gap-1',
          getRarityColor(artwork.rarity),
          'text-white'
        )}>
          {getRarityIcon(artwork.rarity)}
          {artwork.rarity}
        </div>
      </div>

      {/* Staked indicator */}
      {staked && (
        <div className="absolute top-2 left-2 z-10">
          <div className="px-2 py-1 text-xs font-bold bg-green-500/20 text-green-300 border border-green-500/30">
            Staked
          </div>
        </div>
      )}

      {/* Selected indicator */}
      {selected && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl">✓</span>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {/* NFT Image */}
        <div className="relative aspect-square rounded-lg overflow-hidden bg-black/20 border-2 border-gray-400">
          {imageLoading && (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-white/50" />
            </div>
          )}
          
          {imageError ? (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40">
              <div className="text-center">
                <div className="text-4xl mb-2">🎌</div>
                <p className="text-xs text-white/70">Image unavailable</p>
              </div>
            </div>
          ) : (
            <img
              src={artwork.imageUrl}
              alt={artwork.name}
              className="w-full h-full object-cover"
              onError={handleImageError}
              onLoad={handleImageLoad}
              loading="lazy"
            />
          )}

          {/* Loading overlay */}
          {loading && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-white" />
            </div>
          )}
        </div>

        {/* NFT Info */}
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-black text-sm leading-tight">
              {artwork.name}
            </h3>
            {tokenId && (
              <span className="text-xs text-black/60 font-mono">
                #{tokenId.toString()}
              </span>
            )}
          </div>

          <p className="text-xs text-black/80 line-clamp-2">
            {artwork.description}
          </p>

          <div className="space-y-1">
            <div className="flex items-center gap-1">
              <span className="text-xs text-black/60">Ability:</span>
              <span className="text-xs text-black/90">{artwork.specialAbility}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-xs text-black/60">Daily Reward:</span>
              <span className="text-sm font-bold text-green-600">
                {artwork.dailyReward} GCWAN
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        {showActions && !loading && (
          <div className="space-y-2">
            {staked && onUnstake && (
              <RetroButton
                onClick={(e?: React.MouseEvent) => {
                  e?.stopPropagation()
                  onUnstake(e)
                }}
                className="w-full text-xs border-red-400 text-red-600"
              >
                Unstake
              </RetroButton>
            )}
            
            {!staked && onSelect && (
              <RetroButton
                onClick={(e?: React.MouseEvent) => {
                  e?.stopPropagation()
                  onSelect(e)
                }}
                className="w-full text-xs"
              >
                {selected ? 'Selected' : 'Select'}
              </RetroButton>
            )}
          </div>
        )}
      </div>
    </RetroCard>
  )
}