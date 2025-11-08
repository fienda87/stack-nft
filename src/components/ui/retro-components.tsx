'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface RetroWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  showControls?: boolean;
  icon?: React.ReactNode;
}

export const RetroWindow: React.FC<RetroWindowProps> = ({
  title,
  children,
  className,
  showControls = true,
  icon
}) => {
  return (
    <div className={cn('win98-window', className)}>
      {/* Title Bar */}
      <div className="win98-titlebar">
        <div className="win98-titlebar-text">
          {icon && <span className="text-xs">{icon}</span>}
          <span>{title}</span>
        </div>
        {showControls && (
          <div className="win98-titlebar-controls">
            <button className="win98-button px-2 py-0 text-xs">_</button>
            <button className="win98-button px-2 py-0 text-xs">□</button>
            <button className="win98-button px-2 py-0 text-xs">×</button>
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-2">
        {children}
      </div>
    </div>
  );
};

interface RetroButtonProps {
  children: React.ReactNode;
  onClick?: (e?: React.MouseEvent) => void;
  disabled?: boolean;
  className?: string;
  variant?: 'primary' | 'secondary' | 'accent';
}

export const RetroButton: React.FC<RetroButtonProps> = ({
  children,
  onClick,
  disabled,
  className,
  variant = 'primary'
}) => {
  const variantClasses = {
    primary: 'win98-button',
    secondary: 'win98-button bg-gray-300',
    accent: 'win98-button win98-accent-1'
  };

  return (
    <button
      className={cn(variantClasses[variant], className)}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

interface RetroPanelProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export const RetroPanel: React.FC<RetroPanelProps> = ({
  children,
  title,
  className
}) => {
  return (
    <div className={cn('win98-panel', className)}>
      {title && (
        <div className="win98-card-header">
          {title}
        </div>
      )}
      {children}
    </div>
  );
};

interface RetroCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  accent?: boolean;
  onClick?: () => void;
}

export const RetroCard: React.FC<RetroCardProps> = ({
  children,
  title,
  className,
  accent = false,
  onClick
}) => {
  return (
    <div 
      className={cn(
        'win98-card',
        accent && 'win98-accent-2',
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {title && (
        <div className="win98-card-header">
          {title}
        </div>
      )}
      {children}
    </div>
  );
};

interface RetroInputProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  className?: string;
  disabled?: boolean;
}

export const RetroInput: React.FC<RetroInputProps> = ({
  value,
  onChange,
  placeholder,
  type = 'text',
  className,
  disabled
}) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={cn('win98-input', className)}
    />
  );
};

interface RetroSelectProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export const RetroSelect: React.FC<RetroSelectProps> = ({
  value,
  onChange,
  children,
  className,
  disabled
}) => {
  return (
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={cn('win98-select', className)}
    >
      {children}
    </select>
  );
};

interface RetroProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
}

export const RetroProgressBar: React.FC<RetroProgressBarProps> = ({
  value,
  max = 100,
  className,
  showLabel = true
}) => {
  const percentage = Math.round((value / max) * 100);

  return (
    <div className={cn('win98-progress', className)}>
      <div
        className="win98-progress-bar"
        style={{ width: `${percentage}%` }}
      />
      {showLabel && (
        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">
          {percentage}%
        </div>
      )}
    </div>
  );
};

interface RetroTabProps {
  tabs: { id: string; label: string; content: React.ReactNode }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export const RetroTabs: React.FC<RetroTabProps> = ({
  tabs,
  activeTab,
  onTabChange,
  className
}) => {
  return (
    <div className={cn('win98-tabs', className)}>
      <div className="flex border-b border-gray-400">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={cn(
              'win98-tab',
              activeTab === tab.id && 'active'
            )}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-2">
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

interface RetroAlertProps {
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
  className?: string;
}

export const RetroAlert: React.FC<RetroAlertProps> = ({
  type,
  message,
  className
}) => {
  const icons = {
    info: 'ℹ️',
    warning: '⚠️',
    error: '❌',
    success: '✅'
  };

  return (
    <div className={cn('win98-alert', className)}>
      <span className="win98-alert-icon">{icons[type]}</span>
      <span className="win98-alert-message">{message}</span>
    </div>
  );
};

interface RetroLoadingProps {
  className?: string;
  text?: string;
}

export const RetroLoading: React.FC<RetroLoadingProps> = ({
  className,
  text = 'Loading...'
}) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="win98-loading" />
      <span className="text-xs">{text}</span>
    </div>
  );
};

interface RetroTooltipProps {
  text: string;
  children: React.ReactNode;
  className?: string;
}

export const RetroTooltip: React.FC<RetroTooltipProps> = ({
  text,
  children,
  className
}) => {
  const [isVisible, setIsVisible] = React.useState(false);

  return (
    <div className="relative inline-block">
      <div
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </div>
      {isVisible && (
        <div className={cn('win98-tooltip', 'z-50', className)}>
          {text}
        </div>
      )}
    </div>
  );
};

// Retro Icon Component
interface RetroIconProps {
  type: 'folder' | 'file' | 'computer' | 'network' | 'trash' | 'settings';
  className?: string;
}

export const RetroIcon: React.FC<RetroIconProps> = ({ type, className }) => {
  const icons = {
    folder: '📁',
    file: '📄',
    computer: '🖥️',
    network: '🌐',
    trash: '🗑️',
    settings: '⚙️'
  };

  return (
    <span className={cn('text-2xl', className)}>
      {icons[type]}
    </span>
  );
};

// Retro Start Button
interface RetroStartButtonProps {
  onClick?: () => void;
  className?: string;
}

export const RetroStartButton: React.FC<RetroStartButtonProps> = ({
  onClick,
  className
}) => {
  return (
    <button
      className={cn(
        'win98-button flex items-center gap-2 font-bold',
        className
      )}
      onClick={onClick}
    >
      <span className="text-sm">🪟</span>
      <span>Start</span>
    </button>
  );
};

// Retro Taskbar
interface RetroTaskbarProps {
  children?: React.ReactNode;
  className?: string;
}

export const RetroTaskbar: React.FC<RetroTaskbarProps> = ({
  children,
  className
}) => {
  return (
    <div className={cn(
      'win98-panel flex items-center justify-between',
      'fixed bottom-0 left-0 right-0 z-50',
      className
    )}>
      <div className="flex items-center gap-2">
        <RetroStartButton />
        {children}
      </div>
      <div className="flex items-center gap-2 text-xs">
        <span>{new Date().toLocaleTimeString()}</span>
      </div>
    </div>
  );
};

// Retro Desktop Container
interface RetroDesktopProps {
  children: React.ReactNode;
  className?: string;
}

export const RetroDesktop: React.FC<RetroDesktopProps> = ({
  children,
  className
}) => {
  return (
    <div className={cn(
      'win98-container min-h-screen bg-teal-600',
      'relative pb-12', // Space for taskbar
      className
    )}>
      {children}
      <RetroTaskbar />
    </div>
  );
};