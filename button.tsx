import * as React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'default' | 'outline'
}

export function Button({ className = '', variant = 'default', ...props }: ButtonProps) {
  const base = 'px-4 py-2 font-medium rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition'
  const style = variant === 'outline' 
    ? 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-700' 
    : 'bg-indigo-600 text-white hover:bg-indigo-700'
  return <button className={`${base} ${style} ${className}`} {...props} />
}
