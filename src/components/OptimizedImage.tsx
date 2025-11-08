'use client'

import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { optimizeImage, preloadImage } from '@/lib/performance'

interface OptimizedImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  quality?: number
  className?: string
  placeholder?: string
  fallback?: React.ReactNode
  onLoad?: () => void
  onError?: () => void
  lazy?: boolean
  priority?: boolean
}

export function OptimizedImage({
  src,
  alt,
  width,
  height,
  quality = 80,
  className,
  placeholder = '/api/placeholder/200/200',
  fallback,
  onLoad,
  onError,
  lazy = true,
  priority = false
}: OptimizedImageProps) {
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading')
  const [currentSrc, setCurrentSrc] = useState(placeholder)
  const imgRef = useRef<HTMLImageElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  // Optimize image URL
  const optimizedSrc = optimizeImage(src, width, height, quality)

  useEffect(() => {
    if (priority || !lazy) {
      loadImage()
    } else {
      setupIntersectionObserver()
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [src, priority, lazy])

  const loadImage = async () => {
    try {
      setImageState('loading')
      setCurrentSrc(optimizedSrc)
      
      if (priority) {
        await preloadImage(optimizedSrc)
      }
    } catch (error) {
      setImageState('error')
      setCurrentSrc(placeholder)
      onError?.()
    }
  }

  const setupIntersectionObserver = () => {
    if (!imgRef.current) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadImage()
            observerRef.current?.disconnect()
          }
        })
      },
      {
        rootMargin: '50px',
        threshold: 0.1
      }
    )

    observerRef.current.observe(imgRef.current)
  }

  const handleLoad = () => {
    setImageState('loaded')
    onLoad?.()
  }

  const handleError = () => {
    setImageState('error')
    setCurrentSrc(placeholder)
    onError?.()
  }

  if (imageState === 'error' && fallback) {
    return <>{fallback}</>
  }

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Loading skeleton */}
      {imageState === 'loading' && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
      )}
      
      {/* Main image */}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        width={width}
        height={height}
        loading={lazy && !priority ? 'lazy' : 'eager'}
        onLoad={handleLoad}
        onError={handleError}
        className={cn(
          'transition-opacity duration-300',
          imageState === 'loading' ? 'opacity-0' : 'opacity-100',
          className
        )}
        style={{
          objectFit: 'cover',
          width: width ? `${width}px` : '100%',
          height: height ? `${height}px` : 'auto'
        }}
      />
      
      {/* Error state */}
      {imageState === 'error' && !fallback && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
          <div className="text-center">
            <div className="text-4xl mb-2">🖼️</div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Failed to load image
            </p>
          </div>
        </div>
      )}
    </div>
  )
}