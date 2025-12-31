'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, AlertCircle, Loader2, X } from 'lucide-react'
import { useEffect } from 'react'

type AlertType = 'success' | 'error' | 'warning' | 'loading'

interface AlertProps {
  type: AlertType
  message: string
  isOpen: boolean
  onClose: () => void
  duration?: number
}

const icons = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertCircle,
  loading: Loader2,
}

const colors = {
  success: 'bg-green-500/20 border-green-500 text-green-400',
  error: 'bg-red-500/20 border-red-500 text-red-400',
  warning: 'bg-yellow-500/20 border-yellow-500 text-yellow-400',
  loading: 'bg-blue-500/20 border-blue-500 text-blue-400',
}

export default function Alert({ type, message, isOpen, onClose, duration = 5000 }: AlertProps) {
  useEffect(() => {
    if (isOpen && type !== 'loading' && duration > 0) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isOpen, type, duration, onClose])

  const Icon = icons[type]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed top-4 right-4 z-[9999] max-w-md"
        >
          <motion.div
            className={`glass-card rounded-lg p-4 border-2 ${colors[type]} flex items-center gap-3 shadow-2xl`}
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              animate={type === 'loading' ? { rotate: 360 } : {}}
              transition={type === 'loading' ? { duration: 1, repeat: Infinity, ease: 'linear' } : {}}
            >
              <Icon className="w-6 h-6" />
            </motion.div>
            <p className="flex-1 font-medium">{message}</p>
            {type !== 'loading' && (
              <button
                onClick={onClose}
                className="hover:opacity-70 transition-opacity"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


