'use client'

import { motion } from 'framer-motion'
import { Send } from 'lucide-react'

export const TELEGRAM_URL = 'https://t.me/OpportunityRadarAfricaBot'

export function TelegramButton() {
  return (
    <motion.a
      href={TELEGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#229ED9] px-4 py-3 text-white shadow-lg transition-shadow hover:shadow-xl"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Contact us on Telegram"
    >
      <Send className="h-6 w-6" fill="currentColor" />
      <span className="hidden font-medium sm:inline">Telegram Alerts</span>
    </motion.a>
  )
}
