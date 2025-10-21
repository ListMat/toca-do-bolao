"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth"
import { getContestById, mockBets, Bet } from "@/lib/mock-data"
import { NumberGrid } from "@/components/user/number-grid"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { ArrowLeft, Trophy, Calendar, Wallet, Plus, Trash2, Dice5, Eraser, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import { PixPaymentModal } from "@/components/user/pix-payment-modal"

interface Quota {
  id: number
  numbers: number[]
}

export default function ContestPage() {
  const params = useParams()
  const router = useRouter()
  const { user, updateBalance } = useAuth()
  const contest = getContestById(params.id as string)

  const [quotas, setQuotas] = useState<Quota[]>([
    { id: 1, numbers: [] }
  ])
  const [selectedQuotaId, setSelectedQuotaId] = useState(1)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [showPixModal, setShowPixModal] = useState(false)

  if (!contest || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Concurso não encontrado</h2>
          <Button onClick={() => router.push("/dashboard")}>
            Voltar ao Dashboard
          </Button>
        </div>
      </div>
    )
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(value)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  const handleToggleNumber = (number: number) => {
    setQuotas(prev =>
      prev.map(quota =>
        quota.id === selectedQuotaId
          ? {
              ...quota,
              numbers: quota.numbers.includes(number)
                ? quota.numbers.filter(n => n !== number)
                : quota.numbers.length < 16
                ? [...quota.numbers, number]
                : quota.numbers
            }
          : quota
      )
    )
  }

  const handleSurpresinha = () => {
    const randomNumbers: number[] = []
    while (randomNumbers.length < 16) {
      const num = Math.floor(Math.random() * 60) + 1
      if (!randomNumbers.includes(num)) {
        randomNumbers.push(num)
      }
    }
    setQuotas(prev =>
      prev.map(quota =>
        quota.id === selectedQuotaId ? { ...quota, numbers: randomNumbers } : quota
      )
    )
    toast.success("16 números aleatórios selecionados!")
  }

  const handleClearQuota = () => {
    setQuotas(prev =>
      prev.map(quota =>
        quota.id === selectedQuotaId ? { ...quota, numbers: [] } : quota
      )
    )
    toast.info("Números limpos")
  }

  const handleAddQuota = () => {
    if (quotas.length >= 5) {
      toast.error("Máximo de 5 cotas por aposta")
      return
    }
    const newId = Math.max(...quotas.map(q => q.id), 0) + 1
    setQuotas(prev => [...prev, { id: newId, numbers: [] }])
    setSelectedQuotaId(newId)
    toast.success("Nova cota adicionada")
  }

  const handleDeleteQuota = (id: number) => {
    if (quotas.length === 1) {
      toast.error("Você precisa ter pelo menos 1 cota")
      return
    }
    setQuotas(prev => prev.filter(q => q.id !== id))
    if (selectedQuotaId === id) {
      setSelectedQuotaId(quotas[0].id)
    }
    toast.info("Cota removida")
  }

  const calculateTotal = () => {
    const filledQuotas = quotas.filter(q => q.numbers.length === 16).length
    let total = filledQuotas * contest.quotaPrice

    if (contest.promotionType === "percentage" && contest.promotionValue) {
      total = total * (1 - contest.promotionValue / 100)
    } else if (contest.promotionType === "fixed" && contest.promotionValue) {
      total = Math.max(0, total - (contest.promotionValue * filledQuotas))
    }

    return total
  }

  const getFilledQuotas = () => {
    return quotas.filter(q => q.numbers.length === 16).length
  }

  const getIncompleteQuotas = () => {
    return quotas.filter(q => q.numbers.length > 0 && q.numbers.length < 16).length
  }

  const canConfirmBet = () => {
    const total = calculateTotal()
    const hasFilledQuotas = getFilledQuotas() > 0
    const hasIncomplete = getIncompleteQuotas() > 0
    return hasFilledQuotas && !hasIncomplete && user.balance >= total
  }

  const handlePaymentSuccess = (amount: number) => {
    updateBalance(amount)
    toast.success(`Saldo de ${formatCurrency(amount)} adicionado com sucesso!`)
  }

  const handleConfirmBet = () => {
    const total = calculateTotal()
    
    // Verificar se tem saldo suficiente
    if (user.balance < total) {
      setShowPixModal(true)
      return
    }

    const filledQuotasData = quotas
      .filter(q => q.numbers.length === 16)
      .map((quota, index) => ({
        quotaNumber: index + 1,
        selectedNumbers: quota.numbers
      }))

    const newBet: Bet = {
      id: String(mockBets.length + 1),
      userId: user.id,
      contestId: contest.id,
      quotas: filledQuotasData,
      totalValue: total,
      createdAt: new Date().toISOString(),
      status: "active"
    }

    mockBets.push(newBet)
    updateBalance(-total)

    toast.success(`Aposta confirmada! Total: ${formatCurrency(total)}`)
    router.push("/minhas-apostas")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="flex h-14 items-center px-4 gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/dashboard")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold">Nova Aposta</h1>
            <p className="text-xs text-muted-foreground">{contest.title}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4 md:p-6 max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          {/* Left Column - Quotas */}
          <div className="space-y-6">
            {/* Contest Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Trophy className="h-5 w-5 text-primary" />
                      {contest.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 text-sm">
                      <Calendar className="h-3.5 w-3.5" />
                      Sorteio: {formatDate(contest.drawDate)}
                    </CardDescription>
                  </div>
                  <Badge variant="default" className="text-xs">
                    {contest.status === "active" ? "Ativo" : "Encerrado"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Prêmio</p>
                    <p className="text-lg font-bold text-primary">
                      {formatCurrency(contest.prize)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Valor/Cota</p>
                    <p className="text-lg font-semibold">
                      {formatCurrency(contest.quotaPrice)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Cotas</p>
                    <p className="text-lg font-semibold">
                      {contest.soldQuotas}/{contest.totalQuotas}
                    </p>
                  </div>
                  {contest.promotionType && (
                    <div className="space-y-1">
                      <p className="text-xs text-green-600 dark:text-green-400">
                        Promoção
                      </p>
                      <p className="text-lg font-semibold text-green-600 dark:text-green-400">
                        {contest.promotionType === "percentage"
                          ? `${contest.promotionValue}% OFF`
                          : formatCurrency(contest.promotionValue!)}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quotas */}
            {quotas.map((quota, index) => {
              const isSelected = selectedQuotaId === quota.id
              const quotaProgress = (quota.numbers.length / 16) * 100
              
              return (
                <Card 
                  key={quota.id} 
                  className={`transition-all cursor-pointer ${
                    isSelected 
                      ? "ring-2 ring-primary shadow-lg" 
                      : "hover:shadow-md hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedQuotaId(quota.id)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-base flex items-center gap-2">
                          Cota {index + 1}
                          <span className="text-muted-foreground font-normal text-sm">
                            {quota.numbers.length}/16
                          </span>
                          {quota.numbers.length === 16 && (
                            <Badge variant="default" className="text-xs">
                              Completa
                            </Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="text-xs mt-1">
                          {isSelected 
                            ? "Clique nos números para selecionar" 
                            : "Clique aqui para editar esta cota"}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedQuotaId(quota.id)
                            handleSurpresinha()
                          }}
                        >
                          <Dice5 className="h-4 w-4 mr-1.5" />
                          Surpresinha
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedQuotaId(quota.id)
                            handleClearQuota()
                          }}
                          disabled={quota.numbers.length === 0}
                        >
                          <Eraser className="h-4 w-4 mr-1.5" />
                          Limpar
                        </Button>
                        {quotas.length > 1 && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDeleteQuota(quota.id)
                            }}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="space-y-2 pt-3">
                      <Progress value={quotaProgress} className="h-2" />
                      {isSelected && (
                        <p className="text-xs text-muted-foreground">
                          {quota.numbers.length === 16
                            ? "✓ Cota completa!"
                            : `Selecione mais ${16 - quota.numbers.length} números`}
                        </p>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <NumberGrid
                      selectedNumbers={quota.numbers}
                      onToggleNumber={handleToggleNumber}
                      maxSelection={16}
                      disabled={!isSelected}
                    />
                  </CardContent>
                </Card>
              )
            })}

            {/* Add Quota Button */}
            {quotas.length < 5 && (
              <Card className="border-dashed cursor-pointer hover:bg-muted/50 transition-colors" onClick={handleAddQuota}>
                <CardContent className="flex flex-col items-center justify-center py-8">
                  <Plus className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="font-medium">Adicionar Cota</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Até {5 - quotas.length} cotas restantes
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Summary */}
          <div className="lg:sticky lg:top-20 h-fit">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="h-5 w-5" />
                  Resumo da Aposta
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* User Balance */}
                <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <span className="text-sm text-muted-foreground">Seu saldo</span>
                  <span className="text-lg font-bold">{formatCurrency(user.balance)}</span>
                </div>

                <Separator />

                {/* Stats */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Concurso:</span>
                    <span className="font-medium">{contest.title}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Cotas:</span>
                    <span className="font-medium">{quotas.length} de 5</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Completas:</span>
                    <span className="font-medium">{getFilledQuotas()}/{quotas.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {formatCurrency(contest.quotaPrice)} por cota
                    </span>
                    <span className="font-medium">
                      {formatCurrency(contest.quotaPrice * getFilledQuotas())}
                    </span>
                  </div>
                  {contest.promotionType && getFilledQuotas() > 0 && (
                    <div className="flex justify-between text-sm text-green-600 dark:text-green-400">
                      <span>Desconto:</span>
                      <span className="font-medium">
                        {contest.promotionType === "percentage"
                          ? `${contest.promotionValue}%`
                          : formatCurrency(contest.promotionValue!)}
                      </span>
                    </div>
                  )}
                </div>

                <Separator />

                {/* Total */}
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg">
                  <span className="text-base font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-primary">
                    {formatCurrency(calculateTotal())}
                  </span>
                </div>

                {/* Warnings */}
                {getIncompleteQuotas() > 0 && (
                  <div className="flex items-start gap-2 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-orange-500 mt-0.5" />
                    <p className="text-xs text-orange-600 dark:text-orange-400">
                      Complete todas as cotas com 16 números cada para finalizar sua aposta.
                    </p>
                  </div>
                )}

                {user.balance < calculateTotal() && getFilledQuotas() > 0 && (
                  <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <AlertCircle className="h-4 w-4 text-destructive mt-0.5" />
                    <p className="text-xs text-destructive">
                      Saldo insuficiente. Você precisa de {formatCurrency(calculateTotal() - user.balance)} a mais.
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="space-y-2 pt-2">
                  <Button
                    className="w-full"
                    size="lg"
                    disabled={!canConfirmBet()}
                    onClick={() => setShowConfirmDialog(true)}
                  >
                    {!canConfirmBet() && user.balance < calculateTotal()
                      ? "Saldo Insuficiente"
                      : getIncompleteQuotas() > 0
                      ? `Complete as ${getIncompleteQuotas()} cotas`
                      : getFilledQuotas() === 0
                      ? "Preencha pelo menos 1 cota"
                      : "Confirmar Aposta"}
                  </Button>

                  {user.balance < calculateTotal() && getFilledQuotas() > 0 && (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setShowPixModal(true)}
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Adicionar Saldo
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    className="w-full"
                    onClick={() => router.push("/dashboard")}
                  >
                    Cancelar
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* PIX Payment Modal */}
      <PixPaymentModal
        open={showPixModal}
        onOpenChange={setShowPixModal}
        currentBalance={user.balance}
        requiredAmount={calculateTotal()}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Confirm Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Aposta</AlertDialogTitle>
            <AlertDialogDescription className="space-y-2">
              <p>
                Você está prestes a fazer uma aposta de{" "}
                <strong>{formatCurrency(calculateTotal())}</strong> em{" "}
                <strong>{getFilledQuotas()} cota(s)</strong> no concurso{" "}
                <strong>"{contest.title}"</strong>.
              </p>
              <p className="text-xs text-muted-foreground">
                Esta ação não pode ser desfeita e o valor será debitado do seu saldo.
              </p>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmBet}>
              Confirmar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
