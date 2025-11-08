// Security utilities for input validation and XSS protection

/**
 * Sanitizes input to prevent XSS attacks
 */
export const sanitizeInput = (input: string): string => {
  if (typeof input !== 'string') return ''
  
  return input
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()
}

/**
 * Validates Ethereum address format
 */
export const isValidEthereumAddress = (address: string): boolean => {
  if (!address || typeof address !== 'string') return false
  
  // Basic Ethereum address validation
  const ethAddressRegex = /^0x[a-fA-F0-9]{40}$/
  return ethAddressRegex.test(address)
}

/**
 * Validates token amount (must be positive number within reasonable bounds)
 */
export const isValidTokenAmount = (amount: string | number): boolean => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  
  if (isNaN(num) || !isFinite(num)) return false
  if (num <= 0) return false
  if (num > 1e15) return false // Reasonable upper bound
  
  return true
}

/**
 * Validates staking duration (1 day to 1 year)
 */
export const isValidStakingDuration = (days: number): boolean => {
  if (!Number.isInteger(days)) return false
  if (days < 1 || days > 365) return false
  return true
}

/**
 * Validates NFT token ID
 */
export const isValidTokenId = (tokenId: string | bigint): boolean => {
  const id = typeof tokenId === 'string' ? BigInt(tokenId) : tokenId
  
  if (id < BigInt(0) || id > BigInt(Number.MAX_SAFE_INTEGER)) return false
  return true
}

/**
 * Rate limiting implementation
 */
export class RateLimiter {
  private requests: Map<string, number[]> = new Map()
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number = 10, windowMs: number = 60000) {
    this.maxRequests = maxRequests
    this.windowMs = windowMs
  }

  isAllowed(identifier: string): boolean {
    const now = Date.now()
    const requests = this.requests.get(identifier) || []
    
    // Remove old requests outside the window
    const validRequests = requests.filter(time => now - time < this.windowMs)
    
    if (validRequests.length >= this.maxRequests) {
      return false
    }
    
    validRequests.push(now)
    this.requests.set(identifier, validRequests)
    return true
  }

  reset(identifier: string): void {
    this.requests.delete(identifier)
  }
}

/**
 * Content Security Policy headers
 */
export const cspHeaders = {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://cdn.jsdelivr.net",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https: blob:",
    "connect-src 'self' https://rpc-amoy.polygon.technology https://polygon-amoy.blockpi.network/v1/rpc/public",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ].join('; '),
  
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
}

/**
 * Validates and sanitizes user input for forms
 */
export const validateFormInput = (input: {
  [key: string]: string | number | undefined
}): { isValid: boolean; errors: string[]; sanitized: { [key: string]: string } } => {
  const errors: string[] = []
  const sanitized: { [key: string]: string } = {}

  for (const [key, value] of Object.entries(input)) {
    if (value === undefined || value === null) {
      sanitized[key] = ''
      continue
    }

    const stringValue = String(value)
    const cleanValue = sanitizeInput(stringValue)
    sanitized[key] = cleanValue

    // Specific validations based on field name
    switch (key) {
      case 'address':
        if (!isValidEthereumAddress(cleanValue)) {
          errors.push('Invalid Ethereum address format')
        }
        break
        
      case 'amount':
        if (!isValidTokenAmount(cleanValue)) {
          errors.push('Invalid token amount')
        }
        break
        
      case 'duration':
        const days = parseInt(cleanValue)
        if (!isValidStakingDuration(days)) {
          errors.push('Staking duration must be between 1 and 365 days')
        }
        break
        
      case 'tokenId':
        if (!isValidTokenId(cleanValue)) {
          errors.push('Invalid token ID')
        }
        break
        
      default:
        // General length validation
        if (cleanValue.length > 1000) {
          errors.push(`${key} is too long`)
        }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized
  }
}

/**
 * Creates a safe URL for external links
 */
export const createSafeUrl = (url: string): string | null => {
  if (!url || typeof url !== 'string') return null
  
  try {
    const sanitized = sanitizeInput(url)
    const urlObj = new URL(sanitized)
    
    // Only allow http and https protocols
    if (!['http:', 'https:'].includes(urlObj.protocol)) {
      return null
    }
    
    return urlObj.toString()
  } catch {
    return null
  }
}

/**
 * Validates transaction parameters
 */
export const validateTransactionParams = (params: {
  to?: string
  value?: string
  data?: string
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []

  if (params.to && !isValidEthereumAddress(params.to)) {
    errors.push('Invalid recipient address')
  }

  if (params.value && !isValidTokenAmount(params.value)) {
    errors.push('Invalid transaction value')
  }

  if (params.data && typeof params.data === 'string') {
    // Validate hex data
    if (!params.data.startsWith('0x') || !/^[0-9a-fA-F]*$/.test(params.data.slice(2))) {
      errors.push('Invalid transaction data format')
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}