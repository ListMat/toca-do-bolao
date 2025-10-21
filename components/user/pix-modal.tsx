"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Check, Copy } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"

interface PixModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  pixCode: string
  pixQrCode: string
  amount: number
}

export function PixModal({
  open,
  onOpenChange,
  pixCode,
  pixQrCode,
  amount
}: PixModalProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(pixCode)
    setCopied(true)
    toast.success("Código copiado!")
    setTimeout(() => setCopied(false), 2000)
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(value)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Pagamento via Pix</DialogTitle>
          <DialogDescription>
            Escaneie o QR Code ou copie o código abaixo
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="flex flex-col items-center justify-center p-4 bg-muted rounded-lg">
            <div className="relative w-48 h-48 mb-2">
              <Image
                src={pixQrCode}
                alt="QR Code Pix"
                fill
                className="rounded-lg"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Valor: <span className="font-bold text-foreground">{formatCurrency(amount)}</span>
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">
              Código Pix Copia e Cola
            </label>
            <div className="flex gap-2">
              <div className="flex-1 p-2 text-xs bg-muted rounded-md break-all font-mono">
                {pixCode}
              </div>
              <Button
                size="icon"
                variant="outline"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950 p-3 rounded-lg text-sm">
            <p className="text-blue-900 dark:text-blue-100">
              <strong>Atenção:</strong> Após realizar o pagamento, o saldo será creditado automaticamente em sua conta em até 5 minutos.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

PixModal.displayName = "PixModal"

