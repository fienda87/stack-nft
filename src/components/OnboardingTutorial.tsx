'use client'

import { useState, useEffect } from 'react'
import { 
  RetroWindow, 
  RetroButton, 
  RetroProgressBar, 
  RetroPanel 
} from '@/components/ui/retro-components'
import { 
  Play, 
  ArrowRight, 
  ArrowLeft, 
  X, 
  Wallet, 
  Sparkles, 
  Shield, 
  TrendingUp,
  Gift,
  CheckCircle,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface TutorialStep {
  id: string
  title: string
  description: string
  content: React.ReactNode
  action?: {
    text: string
    onClick: () => void
  }
  target?: string // CSS selector for highlighting
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center'
}

interface OnboardingTutorialProps {
  isOpen: boolean
  onClose: () => void
  onComplete?: () => void
  steps?: TutorialStep[]
  autoStart?: boolean
  showProgress?: boolean
  allowSkip?: boolean
}

export function OnboardingTutorial({
  isOpen,
  onClose,
  onComplete,
  autoStart = false,
  showProgress = true,
  allowSkip = true
}: OnboardingTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [highlightedElement, setHighlightedElement] = useState<Element | null>(null)

  const defaultSteps: TutorialStep[] = [
    {
      id: 'welcome',
      title: 'Welcome to GCWAN Staking Arena!',
      description: 'Let us guide you through the amazing world of NFT staking with anime-inspired characters.',
      content: (
        <div className="text-center py-6">
          <div className="w-20 h-20 win98-accent-1 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-lg font-bold mb-3 text-black">
            Start Your Journey
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Stack your NFTs, earn GCWAN tokens, and build your collection of powerful anime characters!
          </p>
          <div className="flex justify-center gap-2 flex-wrap">
            <div className="px-2 py-1 bg-purple-100 border border-purple-300 text-xs font-bold">
              <Wallet className="w-3 h-3 inline mr-1" />
              Web3 Powered
            </div>
            <div className="px-2 py-1 bg-green-100 border border-green-300 text-xs font-bold">
              <TrendingUp className="w-3 h-3 inline mr-1" />
              5% APY
            </div>
            <div className="px-2 py-1 bg-yellow-100 border border-yellow-300 text-xs font-bold">
              <Gift className="w-3 h-3 inline mr-1" />
              Free NFTs
            </div>
          </div>
        </div>
      ),
      position: 'center'
    },
    {
      id: 'connect-wallet',
      title: 'Connect Your Wallet',
      description: 'First, let\'s connect your MetaMask wallet to access the staking features.',
      content: (
        <div className="space-y-3">
          <div className="flex items-center gap-2 p-3 bg-purple-50 border-2 border-purple-300">
            <Wallet className="w-6 h-6 text-purple-600" />
            <div>
              <h4 className="font-bold text-sm">MetaMask Required</h4>
              <p className="text-xs text-gray-600">
                Make sure you have MetaMask installed and unlocked
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-sm">Steps to connect:</h4>
            <ol className="space-y-1 text-xs text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">1.</span>
                Click "Connect MetaMask" in the top-right corner
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">2.</span>
                Approve the connection in MetaMask
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">3.</span>
                Switch to Polygon Amoy testnet when prompted
              </li>
            </ol>
          </div>
        </div>
      ),
      target: '[data-testid="connect-wallet"]',
      position: 'bottom'
    },
    {
      id: 'explore-nfts',
      title: 'Explore Your NFT Collection',
      description: 'Discover your anime characters and their unique abilities.',
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 bg-gray-50 border-2 border-gray-300 text-center">
              <div className="text-xl mb-1">🎌</div>
              <p className="text-xs font-bold">Normal</p>
              <p className="text-xs text-gray-500">10 GCWAN/day</p>
            </div>
            <div className="p-2 bg-blue-50 border-2 border-blue-300 text-center">
              <div className="text-xl mb-1">⚔️</div>
              <p className="text-xs font-bold text-blue-600">Rare</p>
              <p className="text-xs text-gray-500">25 GCWAN/day</p>
            </div>
            <div className="p-2 bg-purple-50 border-2 border-purple-300 text-center">
              <div className="text-xl mb-1">👑</div>
              <p className="text-xs font-bold text-purple-600">Epic</p>
              <p className="text-xs text-gray-500">50 GCWAN/day</p>
            </div>
            <div className="p-2 bg-yellow-50 border-2 border-yellow-300 text-center">
              <div className="text-xl mb-1">💎</div>
              <p className="text-xs font-bold text-yellow-600">Legendary</p>
              <p className="text-xs text-gray-500">100 GCWAN/day</p>
            </div>
          </div>
          <div className="p-2 bg-green-50 border-2 border-green-300">
            <p className="text-xs text-green-600">
              💡 You start with 4 free NFTs - one of each rarity!
            </p>
          </div>
        </div>
      ),
      target: '[data-testid="nft-gallery"]',
      position: 'bottom'
    },
    {
      id: 'staking-basics',
      title: 'Start Staking Your NFTs',
      description: 'Learn how to stake your NFTs and start earning GCWAN tokens.',
      content: (
        <div className="space-y-3">
          <div className="p-3 bg-green-50 border-2 border-green-300">
            <h4 className="font-bold text-sm text-green-600 mb-2">How Staking Works:</h4>
            <ul className="space-y-1 text-xs text-gray-600">
              <li>• Select NFTs you want to stake</li>
              <li>• Choose staking duration (1 hour - 7 days)</li>
              <li>• Earn GCWAN tokens based on rarity</li>
              <li>• Get bonus multipliers for multiple NFTs</li>
            </ul>
          </div>
          <div className="grid grid-cols-1 gap-1">
            <div className="flex justify-between items-center p-2 bg-gray-50 border border-gray-300">
              <span className="text-xs">3+ NFTs staked</span>
              <span className="text-xs font-bold bg-green-100 px-2 py-1 border border-green-300">1.1x bonus</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 border border-gray-300">
              <span className="text-xs">5+ NFTs staked</span>
              <span className="text-xs font-bold bg-blue-100 px-2 py-1 border border-blue-300">1.25x bonus</span>
            </div>
            <div className="flex justify-between items-center p-2 bg-gray-50 border border-gray-300">
              <span className="text-xs">10+ NFTs staked</span>
              <span className="text-xs font-bold bg-purple-100 px-2 py-1 border border-purple-300">1.5x bonus</span>
            </div>
          </div>
        </div>
      ),
      target: '[data-testid="staking-arena"]',
      position: 'bottom'
    },
    {
      id: 'rewards',
      title: 'Track Your Rewards',
      description: 'Monitor your earnings and withdraw your GCWAN tokens.',
      content: (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="p-2 bg-purple-50 border-2 border-purple-300 text-center">
              <TrendingUp className="w-4 h-4 mx-auto mb-1 text-purple-600" />
              <p className="text-xs font-bold">Live Tracking</p>
            </div>
            <div className="p-2 bg-green-50 border-2 border-green-300 text-center">
              <Gift className="w-4 h-4 mx-auto mb-1 text-green-600" />
              <p className="text-xs font-bold">Instant Withdraw</p>
            </div>
          </div>
          <div className="p-2 bg-yellow-50 border-2 border-yellow-300">
            <p className="text-xs text-yellow-600">
              ⚡ Rewards update in real-time! Withdraw anytime without penalties.
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-2">
              Ready to start earning?
            </p>
            <div className="text-lg font-bold text-green-600">
              5% APY + Bonus Multipliers!
            </div>
          </div>
        </div>
      ),
      target: '[data-testid="dashboard"]',
      position: 'top'
    },
    {
      id: 'completion',
      title: 'You\'re All Set! 🎉',
      description: 'Congratulations! You\'re ready to start your NFT staking journey.',
      content: (
        <div className="text-center py-6">
          <div className="w-20 h-20 win98-accent-2 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h3 className="text-lg font-bold mb-3 text-green-600">
            Tutorial Complete!
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            You now know everything you need to start staking NFTs and earning GCWAN tokens. 
            The anime world awaits your collection!
          </p>
          <div className="space-y-2">
            <div className="flex justify-center gap-2 flex-wrap">
              <div className="px-2 py-1 bg-purple-100 border border-purple-300 text-xs font-bold">
                ✅ Wallet Connected
              </div>
              <div className="px-2 py-1 bg-blue-100 border border-blue-300 text-xs font-bold">
                ✅ NFTs Ready
              </div>
              <div className="px-2 py-1 bg-green-100 border border-green-300 text-xs font-bold">
                ✅ Staking Active
              </div>
            </div>
            <p className="text-xs text-gray-500">
              Pro tip: Check back daily to claim your rewards!
            </p>
          </div>
        </div>
      ),
      position: 'center'
    }
  ]

  const steps = defaultSteps

  useEffect(() => {
    if (isOpen && autoStart) {
      setCurrentStep(0)
      setIsCompleted(false)
    }
  }, [isOpen, autoStart])

  useEffect(() => {
    const step = steps[currentStep]
    if (step?.target) {
      const element = document.querySelector(step.target)
      setHighlightedElement(element || null)
    } else {
      setHighlightedElement(null)
    }
  }, [currentStep, steps])

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      handleComplete()
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    setIsCompleted(true)
    onComplete?.()
    setTimeout(() => {
      onClose()
    }, 2000)
  }

  const handleSkip = () => {
    onClose()
  }

  const currentStepData = steps[currentStep]
  const progress = ((currentStep + 1) / steps.length) * 100

  if (!isOpen || isCompleted) return null

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
        {/* Highlight overlay */}
        {highlightedElement && (
          <div
            className="absolute border-4 border-purple-400 rounded-lg shadow-2xl shadow-purple-400/50 pointer-events-none"
            style={{
              top: highlightedElement.getBoundingClientRect().top - 8,
              left: highlightedElement.getBoundingClientRect().left - 8,
              width: highlightedElement.getBoundingClientRect().width + 16,
              height: highlightedElement.getBoundingClientRect().height + 16,
            }}
          />
        )}

        {/* Tutorial Window */}
        <RetroWindow 
          title="Tutorial - GCWAN Staking Arena" 
          className="max-w-md w-full relative z-10"
          icon="📖"
        >
          <div className="space-y-4">
            {/* Window Header */}
            <div className="text-center">
              <h2 className="text-base font-bold text-black">
                {currentStepData.title}
              </h2>
              <p className="text-xs text-gray-600">
                {currentStepData.description}
              </p>
            </div>

            {/* Progress */}
            {showProgress && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Step {currentStep + 1} of {steps.length}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <RetroProgressBar value={progress} max={100} />
              </div>
            )}

            {/* Content */}
            <div className="min-h-[180px] bg-gray-50 border-2 border-gray-300 p-3">
              {currentStepData.content}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {currentStep > 0 && (
                <RetroButton
                  onClick={handlePrevious}
                  className="flex-1 text-xs"
                >
                  <ArrowLeft className="w-3 h-3 mr-1" />
                  Previous
                </RetroButton>
              )}
              
              {currentStepData.action ? (
                <RetroButton
                  onClick={currentStepData.action.onClick}
                  className="flex-1 text-xs win98-accent-1"
                >
                  {currentStepData.action.text}
                  <ChevronRight className="w-3 h-3 ml-1" />
                </RetroButton>
              ) : (
                <RetroButton
                  onClick={handleNext}
                  className="flex-1 text-xs win98-accent-1"
                >
                  {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
                  <ChevronRight className="w-3 h-3 ml-1" />
                </RetroButton>
              )}
            </div>

            {/* Skip Button */}
            {allowSkip && (
              <div className="text-center">
                <button
                  onClick={handleSkip}
                  className="text-xs text-gray-500 hover:text-gray-700 underline"
                >
                  Skip Tutorial
                </button>
              </div>
            )}
          </div>
        </RetroWindow>
      </div>
    </>
  )
}

// Hook for managing tutorial state
export const useOnboardingTutorial = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)

  useEffect(() => {
    // Check if user has completed tutorial
    const completed = localStorage.getItem('gcwan-tutorial-completed')
    if (completed) {
      setIsCompleted(true)
    }
  }, [])

  const startTutorial = () => {
    setIsOpen(true)
  }

  const closeTutorial = () => {
    setIsOpen(false)
  }

  const completeTutorial = () => {
    setIsCompleted(true)
    localStorage.setItem('gcwan-tutorial-completed', 'true')
  }

  const resetTutorial = () => {
    setIsCompleted(false)
    localStorage.removeItem('gcwan-tutorial-completed')
  }

  return {
    isOpen,
    isCompleted,
    startTutorial,
    closeTutorial,
    completeTutorial,
    resetTutorial
  }
}