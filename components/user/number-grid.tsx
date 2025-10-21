"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface NumberGridProps {
  selectedNumbers: number[]
  onToggleNumber: (number: number) => void
  maxSelection: number
  disabled?: boolean
}

export function NumberGrid({
  selectedNumbers,
  onToggleNumber,
  maxSelection,
  disabled = false
}: NumberGridProps) {
  const numbers = Array.from({ length: 60 }, (_, i) => i + 1)

  const isSelected = (num: number) => selectedNumbers.includes(num)

  return (
    <div className="grid grid-cols-10 gap-2">
      {numbers.map((num) => {
        const selected = isSelected(num)
        const canSelect = selectedNumbers.length < maxSelection || selected
        const selectable = canSelect && !disabled

        return (
          <motion.button
            key={num}
            type="button"
            onClick={() => selectable && onToggleNumber(num)}
            disabled={!selectable && !selected}
            whileHover={selectable ? { scale: 1.1 } : {}}
            whileTap={selectable ? { scale: 0.95 } : {}}
            transition={{ type: "spring", stiffness: 300 }}
            className={cn(
              "aspect-square rounded-md text-sm font-semibold transition-all",
              "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
              selected
                ? "bg-primary text-primary-foreground shadow-md"
                : selectable
                ? "bg-secondary hover:bg-secondary/80 text-secondary-foreground"
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
            )}
          >
            {num.toString().padStart(2, "0")}
          </motion.button>
        )
      })}
    </div>
  )
}

