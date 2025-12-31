'use client'

import { ReactNode } from 'react'
import { isWebGLSupported } from '@/lib/utils/webgl'

interface WebGLFallbackProps {
  children: ReactNode
  fallback: ReactNode
}

export default function WebGLFallback({ children, fallback }: WebGLFallbackProps) {
  if (typeof window === 'undefined') {
    return <>{fallback}</>
  }

  return isWebGLSupported() ? <>{children}</> : <>{fallback}</>
}


