'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import Alert from './Alert'

type AlertType = 'success' | 'error' | 'warning' | 'loading'

interface AlertContextType {
  showAlert: (type: AlertType, message: string, duration?: number) => void
}

const AlertContext = createContext<AlertContextType | undefined>(undefined)

export function useAlert() {
  const context = useContext(AlertContext)
  if (!context) {
    throw new Error('useAlert must be used within AlertProvider')
  }
  return context
}

export function AlertProvider({ children }: { children: ReactNode }) {
  const [alert, setAlert] = useState<{
    type: AlertType
    message: string
    isOpen: boolean
    duration?: number
  }>({
    type: 'success',
    message: '',
    isOpen: false,
  })

  const showAlert = (type: AlertType, message: string, duration = 5000) => {
    setAlert({ type, message, isOpen: true, duration })
  }

  const closeAlert = () => {
    setAlert((prev) => ({ ...prev, isOpen: false }))
  }

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      <Alert
        type={alert.type}
        message={alert.message}
        isOpen={alert.isOpen}
        onClose={closeAlert}
        duration={alert.duration}
      />
    </AlertContext.Provider>
  )
}


