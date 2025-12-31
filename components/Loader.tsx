'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function Loader({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 2 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[9999] bg-dark flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <Image
            src="/logo.png"
            alt="MZ Technicals"
            width={150}
            height={150}
            className="mx-auto"
            priority
          />
        </motion.div>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '250px' }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-4 rounded-full"
        />
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-light text-sm font-medium"
        >
          Loading...
        </motion.p>
      </div>
    </motion.div>
  )
}
