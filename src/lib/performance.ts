// Performance optimization utilities
'use client'

import { useEffect } from 'react'
import React from 'react'

// Image optimization
export const optimizeImage = (
  src: string,
  width?: number,
  height?: number,
  quality: number = 80
): string => {
  if (!src) return ''
  
  try {
    const url = new URL(src)
    
    // Add optimization parameters for supported CDNs
    if (url.hostname.includes('cloudinary.com')) {
      if (width) url.searchParams.set('w', width.toString())
      if (height) url.searchParams.set('h', height.toString())
      url.searchParams.set('q', quality.toString())
      url.searchParams.set('f_auto', 'auto')
    } else if (url.hostname.includes('imgix.com')) {
      if (width) url.searchParams.set('w', width.toString())
      if (height) url.searchParams.set('h', height.toString())
      url.searchParams.set('q', quality.toString())
      url.searchParams.set('auto', 'format,compress')
    }
    
    return url.toString()
  } catch {
    return src
  }
}

// Preload image
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = reject
    img.src = src
  })
}

// Preload multiple images
export const preloadImages = (srcs: string[]): Promise<void[]> => {
  return Promise.all(srcs.map(preloadImage))
}

// Intersection Observer for lazy loading
export const createIntersectionObserver = (
  callback: IntersectionObserverCallback,
  options: IntersectionObserverInit = {}
): IntersectionObserver => {
  const defaultOptions: IntersectionObserverInit = {
    rootMargin: '50px',
    threshold: 0.1,
    ...options
  }

  return new IntersectionObserver(callback, defaultOptions)
}

// Debounce function
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

// Throttle function
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean = false

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

// Memoization helper
export const memoize = <T extends (...args: any[]) => any>(
  func: T,
  keyGenerator?: (...args: Parameters<T>) => string
): T => {
  const cache = new Map<string, ReturnType<T>>()

  return ((...args: Parameters<T>) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args)
    
    if (cache.has(key)) {
      return cache.get(key)!
    }

    const result = func(...args)
    cache.set(key, result)
    return result
  }) as T
}

// Performance monitoring
export class PerformanceMonitor {
  private static instance: PerformanceMonitor
  private marks: Map<string, number> = new Map()
  private measures: Map<string, number> = new Map()

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor()
    }
    return PerformanceMonitor.instance
  }

  mark(name: string): void {
    this.marks.set(name, performance.now())
  }

  measure(name: string, startMark?: string): number {
    const endTime = performance.now()
    const startTime = startMark ? this.marks.get(startMark) : this.marks.get(name)
    
    if (startTime === undefined) {
      console.warn(`Mark "${startMark || name}" not found`)
      return 0
    }

    const duration = endTime - startTime
    this.measures.set(name, duration)
    
    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.log(`Performance: ${name} took ${duration.toFixed(2)}ms`)
    }

    return duration
  }

  getMeasure(name: string): number | undefined {
    return this.measures.get(name)
  }

  getAllMeasures(): Record<string, number> {
    return Object.fromEntries(this.measures)
  }

  clear(): void {
    this.marks.clear()
    this.measures.clear()
  }
}

// Resource loading optimization
export const loadResource = (
  href: string,
  type: 'script' | 'style' | 'image',
  async: boolean = false
): Promise<void> => {
  return new Promise((resolve, reject) => {
    let element: HTMLScriptElement | HTMLLinkElement | HTMLImageElement

    switch (type) {
      case 'script':
        element = document.createElement('script')
        element.src = href
        element.async = async
        break
      case 'style':
        element = document.createElement('link')
        element.rel = 'stylesheet'
        element.href = href
        break
      case 'image':
        element = document.createElement('link')
        element.rel = 'preload'
        element.as = 'image'
        element.href = href
        break
    }

    element.onload = () => resolve()
    element.onerror = reject

    document.head.appendChild(element)
  })
}

// Bundle size monitoring
export const getBundleSize = async (): Promise<{
  total: number
  compressed: number
  uncompressed: number
}> => {
  if (typeof window === 'undefined') {
    return { total: 0, compressed: 0, uncompressed: 0 }
  }

  const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  
  let total = 0
  let compressed = 0
  let uncompressed = 0

  resources.forEach(resource => {
    if (resource.name.includes('.js') || resource.name.includes('.css')) {
      total += resource.transferSize || 0
      compressed += resource.encodedBodySize || 0
      uncompressed += resource.decodedBodySize || 0
    }
  })

  return { total, compressed, uncompressed }
}

// Critical resource preloading
export const preloadCriticalResources = (): void => {
  const criticalResources: Array<{url: string, type: string}> = [
    // Add critical CSS, JS, and font URLs here
  ]

  criticalResources.forEach(resource => {
    const link = document.createElement('link')
    link.rel = 'preload'
    link.href = resource.url
    link.as = resource.type
    document.head.appendChild(link)
  })
}

// Web Vitals monitoring
export const reportWebVitals = (metric: any): void => {
  // In production, send to analytics service
  if (process.env.NODE_ENV === 'production') {
    console.log('Web Vital:', metric)
  }
}

// React performance optimization hooks
export const usePerformanceMark = (name: string) => {
  useEffect(() => {
    PerformanceMonitor.getInstance().mark(`${name}_start`)
    
    return () => {
      PerformanceMonitor.getInstance().measure(name, `${name}_start`)
    }
  }, [name])
}

// Lazy loading component wrapper
export const withLazyLoading = <P extends object>(
  Component: React.ComponentType<P>,
  fallback?: React.ReactNode
) => {
  return React.lazy(() => Promise.resolve({ default: Component }))
}

// Service Worker registration for caching
export const registerServiceWorker = async (): Promise<void> => {
  if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js')
      console.log('Service Worker registered:', registration)
    } catch (error) {
      console.error('Service Worker registration failed:', error)
    }
  }
}

// Cache management
export class CacheManager {
  private static instance: CacheManager
  private cacheName = 'gcwan-app-cache-v1'

  static getInstance(): CacheManager {
    if (!CacheManager.instance) {
      CacheManager.instance = new CacheManager()
    }
    return CacheManager.instance
  }

  async addToCache(request: RequestInfo, response: Response): Promise<void> {
    if ('caches' in window) {
      const cache = await caches.open(this.cacheName)
      await cache.put(request, response)
    }
  }

  async getFromCache(request: RequestInfo): Promise<Response | undefined> {
    if ('caches' in window) {
      const cache = await caches.open(this.cacheName)
      return cache.match(request)
    }
    return undefined
  }

  async clearCache(): Promise<void> {
    if ('caches' in window) {
      await caches.delete(this.cacheName)
    }
  }
}

// Export performance monitor instance
export const performanceMonitor = PerformanceMonitor.getInstance()
export const cacheManager = CacheManager.getInstance()