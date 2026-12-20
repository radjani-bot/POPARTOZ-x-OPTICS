import React from 'react';
import { ChevronDown } from 'lucide-react';

// ============================================================================
// GLUESTACK UI PRIMITIVE LAYER (Self-Contained Swiss Brutalist Edition)
// ============================================================================
// Implemented to strictly mirror Gluestack UI's composable component API
// (Box, VStack, HStack, Heading, Text, Input, Select, Button, Textarea)
// while guaranteeing zero-dependency compilation.

export interface BoxProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
}
export const Box: React.FC<BoxProps> = ({ className = '', children, ...props }) => (
  <div className={className} {...props}>{children}</div>
);

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  space?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'none';
  className?: string;
  children?: React.ReactNode;
}
const spaceMap = {
  none: 'gap-0',
  xs: 'gap-1',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-8',
};

export const VStack: React.FC<StackProps> = ({ space = 'md', className = '', children, ...props }) => (
  <div className={`flex flex-col ${spaceMap[space]} ${className}`} {...props}>{children}</div>
);

export const HStack: React.FC<StackProps> = ({ space = 'md', className = '', children, ...props }) => (
  <div className={`flex flex-row items-center ${spaceMap[space]} ${className}`} {...props}>{children}</div>
);

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  className?: string;
  children?: React.ReactNode;
}
const headingSizes = {
  xs: 'text-xs font-bold tracking-wider uppercase',
  sm: 'text-sm font-bold tracking-wider uppercase',
  md: 'text-base font-extrabold tracking-tight uppercase',
  lg: 'text-lg md:text-xl font-black tracking-tight uppercase',
  xl: 'text-xl md:text-2xl font-black tracking-tighter uppercase',
  '2xl': 'text-2xl md:text-3xl font-black tracking-tighter uppercase leading-none',
  '3xl': 'text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none',
  '4xl': 'text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none',
};
export const Heading: React.FC<HeadingProps> = ({ size = 'lg', className = '', children, ...props }) => (
  <h2 className={`${headingSizes[size]} ${className}`} {...props}>{children}</h2>
);

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  mono?: boolean;
  className?: string;
  children?: React.ReactNode;
}
export const Text: React.FC<TextProps> = ({ size = 'sm', mono = false, className = '', children, ...props }) => {
  const sizeClasses = {
    xs: 'text-[11px] leading-tight',
    sm: 'text-xs leading-snug',
    md: 'text-sm leading-normal',
    lg: 'text-base leading-relaxed',
  };
  return (
    <p className={`${sizeClasses[size]} ${mono ? 'font-mono' : 'font-sans'} ${className}`} {...props}>
      {children}
    </p>
  );
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline' | 'parchment' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  children?: React.ReactNode;
}
export const Button: React.FC<ButtonProps> = ({
  variant = 'solid',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const variants = {
    solid: 'bg-[#2b6777] text-white hover:bg-[#52ab98] dark:bg-[#52ab98] dark:text-[#0d1b22] dark:hover:bg-white active:translate-y-[1px] border-2 border-[#2b6777] dark:border-[#52ab98]',
    outline: 'bg-white text-[#2b6777] hover:bg-[#c8d8e4] dark:bg-[#0d1b22] dark:text-[#c8d8e4] dark:hover:bg-[#1a3440] border-2 border-[#2b6777] dark:border-[#52ab98] active:translate-y-[1px]',
    parchment: 'bg-[#52ab98] text-white hover:bg-[#2b6777] hover:text-white dark:bg-[#52ab98] dark:text-[#0d1b22] dark:hover:bg-white border-2 border-[#2b6777] dark:border-[#c8d8e4] active:translate-y-[1px]',
    ghost: 'bg-transparent text-[#2b6777] dark:text-[#c8d8e4] hover:bg-[#c8d8e4] dark:hover:bg-[#1a3440] border border-transparent hover:border-[#2b6777] dark:hover:border-[#52ab98]',
  };
  const sizes = {
    sm: 'px-2.5 py-1 text-xs font-mono uppercase tracking-wider',
    md: 'px-4 py-2.5 text-xs font-bold uppercase tracking-wider',
    lg: 'px-6 py-4 text-sm font-black uppercase tracking-widest',
    xl: 'px-8 py-5 text-base md:text-lg font-black uppercase tracking-widest',
  };
  return (
    <button
      className={`transition-colors duration-100 flex items-center justify-center gap-2 select-none cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}
export const Input: React.FC<InputProps> = ({ className = '', ...props }) => (
  <input
    className={`w-full bg-white text-[#2b6777] border-2 border-[#2b6777] dark:bg-[#0d1b22] dark:text-white dark:border-[#52ab98] px-3.5 py-2.5 text-sm font-mono placeholder:text-[#2b6777]/45 dark:placeholder:text-[#c8d8e4]/40 focus:outline-none focus:bg-[#c8d8e4]/35 dark:focus:bg-[#1a3440] transition-colors ${className}`}
    {...props}
  />
);

export interface SelectOption {
  label: string;
  value: string;
  index?: number;
}
export interface SelectProps {
  value: string;
  onValueChange: (val: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}
export const Select: React.FC<SelectProps> = ({
  value,
  onValueChange,
  options,
  placeholder = 'SELECT OPTION',
  className = '',
  disabled = false,
}) => (
  <div className={`relative w-full ${className}`}>
    <select
      value={value}
      disabled={disabled}
      onChange={(e) => onValueChange(e.target.value)}
      className="w-full appearance-none bg-white text-[#2b6777] border-2 border-[#2b6777] dark:bg-[#0d1b22] dark:text-white dark:border-[#52ab98] px-3.5 py-2.5 pr-10 text-sm font-mono font-bold focus:outline-none focus:bg-[#c8d8e4]/35 dark:focus:bg-[#1a3440] transition-colors cursor-pointer disabled:opacity-50"
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-white text-[#2b6777] dark:bg-[#0d1b22] dark:text-white font-mono py-1">
          {opt.index !== undefined ? `${String(opt.index).padStart(2, '0')} — ${opt.label}` : opt.label}
        </option>
      ))}
    </select>
    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 border-l-2 border-[#2b6777] dark:border-[#52ab98] bg-[#c8d8e4] dark:bg-[#52ab98] text-[#2b6777] dark:text-[#0d1b22]">
      <ChevronDown className="w-4 h-4 stroke-[2.5]" />
    </div>
  </div>
);

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}
export const Textarea: React.FC<TextareaProps> = ({ className = '', ...props }) => (
  <textarea
    className={`w-full bg-[#c8d8e4]/40 text-[#2b6777] border-2 border-[#2b6777] dark:bg-[#0d1b22] dark:text-[#c8d8e4] dark:border-[#52ab98] p-4 md:p-6 font-mono text-sm md:text-base leading-relaxed focus:outline-none resize-none selection:bg-[#2b6777] selection:text-white dark:selection:bg-[#52ab98] dark:selection:text-[#0d1b22] ${className}`}
    {...props}
  />
);
