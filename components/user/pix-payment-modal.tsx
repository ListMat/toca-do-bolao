"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wallet, Copy, CheckCircle, AlertCircle, QrCode } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"

interface PixPaymentModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentBalance: number
  requiredAmount: number
  onPaymentSuccess: (amount: number) => void
}

export function PixPaymentModal({
  open,
  onOpenChange,
  currentBalance,
  requiredAmount,
  onPaymentSuccess
}: PixPaymentModalProps) {
  const missingAmount = Math.max(0, requiredAmount - currentBalance)
  const [amount, setAmount] = useState(missingAmount.toFixed(2))
  const [showQRCode, setShowQRCode] = useState(false)
  const [pixData, setPixData] = useState({
    code: "",
    qrCodeUrl: ""
  })

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(value)
  }

  const handleGeneratePix = () => {
    const amountValue = parseFloat(amount)
    
    if (isNaN(amountValue) || amountValue <= 0) {
      toast.error("Digite um valor válido")
      return
    }

    // Gerar código PIX simulado
    const pixCode = `00020126580014br.gov.bcb.pix0136${Math.random().toString(36).substring(2, 15)}-${Math.random().toString(36).substring(2, 15)}5204000053039865802BR5925TOCA DO BOLAO LTDA6009SAO PAULO62070503***6304${Math.random().toString(16).substring(2, 6).toUpperCase()}`
    
    setPixData({
      code: pixCode,
      qrCodeUrl: `https://placehold.co/300x300/6366f1/white?text=QR+CODE+PIX+${amountValue.toFixed(2)}`
    })
    
    setShowQRCode(true)
    toast.success("QR Code gerado com sucesso!")
  }

  const handleCopyPixCode = () => {
    navigator.clipboard.writeText(pixData.code)
    toast.success("Código PIX copiado!")
  }

  const handleSimulatePayment = () => {
    const amountValue = parseFloat(amount)
    
    // Simular pagamento após 2 segundos
    toast.loading("Processando pagamento...", { duration: 2000 })
    
    setTimeout(() => {
      onPaymentSuccess(amountValue)
      onOpenChange(false)
      setShowQRCode(false)
      toast.success("✅ Saldo adicionado com sucesso! Você já pode finalizar sua aposta.")
    }, 2000)
  }

  const handleAmountChange = (value: string) => {
    // Remove tudo que não é número ou vírgula/ponto
    const cleaned = value.replace(/[^\d.,]/g, '')
    // Substitui vírgula por ponto
    const normalized = cleaned.replace(',', '.')
    setAmount(normalized)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-primary" />
            Adicionar Saldo via Pix
          </DialogTitle>
          <DialogDescription>
            Complete seu saldo para finalizar sua aposta
          </DialogDescription>
        </DialogHeader>

        {!showQRCode ? (
          <div className="space-y-6 py-4">
            {/* Informações de Saldo */}
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm text-muted-foreground">Saldo atual:</span>
                <span className="text-lg font-bold">{formatCurrency(currentBalance)}</span>
              </div>

              {missingAmount > 0 && (
                <Alert variant="destructive" className="bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Valor faltante: <strong>{formatCurrency(missingAmount)}</strong>
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <Separator />

            {/* Input de Valor */}
            <div className="space-y-3">
              <Label htmlFor="amount">Digite o valor que deseja adicionar:</Label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-muted-foreground">R$</span>
                <Input
                  id="amount"
                  type="text"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className="pl-10 text-lg font-semibold"
                  placeholder="0,00"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                💡 O valor sugerido é o necessário para completar sua aposta, mas você pode adicionar outro valor se quiser.
              </p>
            </div>

            {/* Preview do novo saldo */}
            {amount && !isNaN(parseFloat(amount)) && parseFloat(amount) > 0 && (
              <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Novo saldo após pagamento:</span>
                  <span className="text-xl font-bold text-primary">
                    {formatCurrency(currentBalance + parseFloat(amount))}
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6 py-4">
            {/* QR Code */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative w-64 h-64 mb-4 border-2 border-dashed border-primary/20 rounded-lg overflow-hidden">
                <Image
                  src={pixData.qrCodeUrl}
                  alt="QR Code PIX"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <Badge variant="outline" className="text-lg px-4 py-2">
                {formatCurrency(parseFloat(amount))}
              </Badge>
            </div>

            <Separator />

            {/* Dados do PIX */}
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Nome do recebedor:</p>
                <p className="font-semibold">Toca do Bolão LTDA</p>
              </div>

              <div>
                <Label className="text-sm text-muted-foreground">Chave PIX (Copia e Cola):</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    value={pixData.code}
                    readOnly
                    className="text-xs font-mono"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleCopyPixCode}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <Alert className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
              <AlertCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <AlertDescription className="text-blue-800 dark:text-blue-200">
                Após realizar o pagamento, o saldo será atualizado automaticamente em até 1 minuto.
              </AlertDescription>
            </Alert>

            {/* Botão para simular pagamento (desenvolvimento) */}
            <Button
              variant="outline"
              className="w-full"
              onClick={handleSimulatePayment}
            >
              <CheckCircle className="mr-2 h-4 w-4" />
              Simular Pagamento (Dev)
            </Button>
          </div>
        )}

        <DialogFooter>
          {!showQRCode ? (
            <>
              <Button variant="outline" onClick={() => onOpenChange(false)}>
                Cancelar
              </Button>
              <Button onClick={handleGeneratePix}>
                <QrCode className="mr-2 h-4 w-4" />
                Gerar QR Code
              </Button>
            </>
          ) : (
            <Button variant="outline" onClick={() => {
              setShowQRCode(false)
              onOpenChange(false)
            }}>
              Fechar
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

PixPaymentModal.displayName = "PixPaymentModal"

