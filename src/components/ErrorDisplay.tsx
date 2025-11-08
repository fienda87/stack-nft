'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { 
  AlertTriangle, 
  X, 
  RefreshCw, 
  ExternalLink,
  Clock,
  Wifi,
  Wallet,
  Shield
} from 'lucide-react'
import { AppError, ErrorType, ErrorSeverity } from '@/lib/error-handling'
import { cn } from '@/lib/utils'

interface ErrorDisplayProps {
  error: AppError
  onRetry?: () => void
  onDismiss?: () => void
  className?: string
  showDetails?: boolean
}

export function ErrorDisplay({ 
  error, 
  onRetry, 
  onDismiss, 
  className,
  showDetails = false 
}: ErrorDisplayProps) {
  const [showFullDetails, setShowFullDetails] = useState(false)

  const getErrorIcon = (type: ErrorType) => {
    switch (type) {
      case ErrorType.NETWORK_ERROR:
        return <Wifi className="w-5 h-5" />
      case ErrorType.WALLET_ERROR:
        return <Wallet className="w-5 h-5" />
      case ErrorType.CONTRACT_ERROR:
        return <Shield className="w-5 h-5" />
      default:
        return <AlertTriangle className="w-5 h-5" />
    }
  }

  const getSeverityColor = (severity: ErrorSeverity) => {
    switch (severity) {
      case ErrorSeverity.LOW:
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-300'
      case ErrorSeverity.MEDIUM:
        return 'bg-orange-500/20 border-orange-500/30 text-orange-300'
      case ErrorSeverity.HIGH:
        return 'bg-red-500/20 border-red-500/30 text-red-300'
      case ErrorSeverity.CRITICAL:
        return 'bg-red-600/20 border-red-600/30 text-red-200'
      default:
        return 'bg-gray-500/20 border-gray-500/30 text-gray-300'
    }
  }

  const getSeverityBadge = (severity: ErrorSeverity) => {
    switch (severity) {
      case ErrorSeverity.LOW:
        return 'bg-yellow-500 text-yellow-900'
      case ErrorSeverity.MEDIUM:
        return 'bg-orange-500 text-orange-900'
      case ErrorSeverity.HIGH:
        return 'bg-red-500 text-red-900'
      case ErrorSeverity.CRITICAL:
        return 'bg-red-600 text-red-100'
      default:
        return 'bg-gray-500 text-gray-900'
    }
  }

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString()
  }

  const canRetry = error.retryable && onRetry && (!error.maxRetries || error.retryCount! < error.maxRetries)

  return (
    <Alert className={cn(getSeverityColor(error.severity), className)}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {getErrorIcon(error.type)}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-sm">
              {error.userMessage}
            </h4>
            <div className="flex items-center gap-2">
              <Badge className={getSeverityBadge(error.severity)} variant="secondary">
                {error.severity}
              </Badge>
              {onDismiss && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={onDismiss}
                  className="h-6 w-6 p-0 hover:bg-white/10"
                >
                  <X className="w-3 h-3" />
                </Button>
              )}
            </div>
          </div>

          <AlertDescription className="text-sm mb-3">
            {error.userMessage}
          </AlertDescription>

          {/* Retry Information */}
          {error.retryable && (
            <div className="flex items-center gap-2 text-xs mb-3">
              <Clock className="w-3 h-3" />
              <span>
                {error.retryCount && error.maxRetries 
                  ? `Retry attempt ${error.retryCount} of ${error.maxRetries}`
                  : 'This error can be retried'
                }
              </span>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2">
            {canRetry && (
              <Button
                size="sm"
                onClick={onRetry}
                className="bg-white/20 hover:bg-white/30"
              >
                <RefreshCw className="w-3 h-3 mr-1" />
                Retry
              </Button>
            )}
            
            {showDetails && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowFullDetails(!showFullDetails)}
                className="border-white/20 text-white hover:bg-white/10"
              >
                {showFullDetails ? 'Hide' : 'Show'} Details
              </Button>
            )}
          </div>

          {/* Error Details */}
          {showFullDetails && showDetails && (
            <div className="mt-3 p-3 bg-black/20 rounded text-xs">
              <div className="space-y-2">
                <div>
                  <strong>Error ID:</strong> {error.id}
                </div>
                <div>
                  <strong>Type:</strong> {error.type}
                </div>
                <div>
                  <strong>Time:</strong> {formatTimestamp(error.timestamp)}
                </div>
                {error.code && (
                  <div>
                    <strong>Code:</strong> {error.code}
                  </div>
                )}
                {error.context && Object.keys(error.context).length > 0 && (
                  <div>
                    <strong>Context:</strong>
                    <pre className="mt-1 whitespace-pre-wrap">
                      {JSON.stringify(error.context, null, 2)}
                    </pre>
                  </div>
                )}
                {process.env.NODE_ENV === 'development' && error.technicalMessage && (
                  <div>
                    <strong>Technical Details:</strong>
                    <pre className="mt-1 whitespace-pre-wrap">
                      {error.technicalMessage}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Alert>
  )
}

// Toast-style error notification
export function ErrorToast({ error, onRetry, onDismiss }: ErrorDisplayProps) {
  const getSeverityColor = (severity: ErrorSeverity) => {
    switch (severity) {
      case ErrorSeverity.LOW:
        return 'bg-yellow-600 text-white'
      case ErrorSeverity.MEDIUM:
        return 'bg-orange-600 text-white'
      case ErrorSeverity.HIGH:
      case ErrorSeverity.CRITICAL:
        return 'bg-red-600 text-white'
      default:
        return 'bg-gray-600 text-white'
    }
  }

  return (
    <div className={cn(
      'fixed top-4 right-4 z-50 max-w-sm p-4 rounded-lg shadow-lg',
      getSeverityColor(error.severity)
    )}>
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
        
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm mb-1">
            {error.userMessage}
          </p>
          
          <div className="flex gap-2 mt-2">
            {error.retryable && onRetry && (
              <Button
                size="sm"
                variant="secondary"
                onClick={onRetry}
                className="h-6 px-2 text-xs bg-white/20 hover:bg-white/30"
              >
                Retry
              </Button>
            )}
            
            {onDismiss && (
              <Button
                size="sm"
                variant="ghost"
                onClick={onDismiss}
                className="h-6 px-2 text-xs hover:bg-white/10"
              >
                Dismiss
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// Error list component
export function ErrorList({ 
  errors, 
  onRetry, 
  onDismiss, 
  onClearAll 
}: {
  errors: AppError[]
  onRetry?: (errorId: string) => void
  onDismiss?: (errorId: string) => void
  onClearAll?: () => void
}) {
  if (errors.length === 0) {
    return (
      <div className="text-center text-gray-400 py-8">
        <Shield className="w-12 h-12 mx-auto mb-2 opacity-50" />
        <p>No errors to display</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">
          Recent Errors ({errors.length})
        </h3>
        {onClearAll && (
          <Button
            size="sm"
            variant="outline"
            onClick={onClearAll}
            className="border-red-400 text-red-300 hover:bg-red-500/20"
          >
            Clear All
          </Button>
        )}
      </div>
      
      {errors.map((error) => (
        <ErrorDisplay
          key={error.id}
          error={error}
          onRetry={() => onRetry?.(error.id)}
          onDismiss={() => onDismiss?.(error.id)}
          showDetails={true}
        />
      ))}
    </div>
  )
}