"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth"
import { getUserDeposits, mockDeposits, Deposit } from "@/lib/mock-data"
import { UserLayout } from "@/components/user/user-layout"
import { PixModal } from "@/components/user/pix-modal"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Wallet, Plus, Check, Clock, X } from "lucide-react"
import { toast } from "sonner"

export default function DepositsPage() {
  const { user, updateBalance } = useAuth()
  const [amount, setAmount] = useState("")
  const [showPixModal, setShowPixModal] = useState(false)
  const [currentDeposit, setCurrentDeposit] = useState<Deposit | null>(null)

  if (!user) {
    return null
  }

  const userDeposits = getUserDeposits(user.id)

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
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  const handleGeneratePix = () => {
    const value = parseFloat(amount)

    if (isNaN(value) || value <= 0) {
      toast.error("Digite um valor válido")
      return
    }

    if (value < 10) {
      toast.error("Valor mínimo de depósito é R$ 10,00")
      return
    }

    // Create new deposit
    const newDeposit: Deposit = {
      id: String(mockDeposits.length + 1),
      userId: user.id,
      amount: value,
      status: "pending",
      pixCode: `00020126580014br.gov.bcb.pix0136${Math.random().toString(36).substring(7)}-xxxx-xxxx-xxxx-xxxxxxxxxxxx5204000053039865802BR5925TOCA DO BOLAO LTDA6009SAO PAULO62070503***6304XXXX`,
      pixQrCode: "https://placehold.co/300x300/6366f1/white?text=QR+CODE+PIX",
      createdAt: new Date().toISOString()
    }

    mockDeposits.push(newDeposit)
    setCurrentDeposit(newDeposit)
    setShowPixModal(true)
    setAmount("")
    toast.success("Pix gerado com sucesso!")

    // Simulate automatic payment confirmation after 10 seconds (for demo)
    setTimeout(() => {
      newDeposit.status = "paid"
      newDeposit.paidAt = new Date().toISOString()
      updateBalance(value)
      toast.success(`Depósito de ${formatCurrency(value)} confirmado!`)
    }, 10000)
  }

  const statusConfig = {
    pending: {
      label: "Pendente",
      variant: "outline" as const,
      icon: Clock,
      color: "text-yellow-600"
    },
    paid: {
      label: "Pago",
      variant: "default" as const,
      icon: Check,
      color: "text-green-600"
    },
    failed: {
      label: "Falhou",
      variant: "destructive" as const,
      icon: X,
      color: "text-red-600"
    }
  }

  return (
    <UserLayout title="Depósitos">
      <div className="p-6 space-y-6">
        <div className="grid md:grid-cols-[400px_1fr] gap-6">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="h-5 w-5" />
                  Saldo Atual
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-primary">
                  {formatCurrency(user.balance)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Novo Depósito</CardTitle>
                <CardDescription>
                  Adicione saldo à sua conta via Pix
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Valor do Depósito</Label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        R$
                      </span>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0,00"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="pl-10"
                        min="10"
                        step="0.01"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Valor mínimo: R$ 10,00
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[50, 100, 200].map((value) => (
                    <Button
                      key={value}
                      variant="outline"
                      size="sm"
                      onClick={() => setAmount(String(value))}
                    >
                      R$ {value}
                    </Button>
                  ))}
                </div>

                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleGeneratePix}
                  disabled={!amount || parseFloat(amount) < 10}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Gerar Pix
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Histórico de Depósitos</CardTitle>
              <CardDescription>
                Seus últimos depósitos
              </CardDescription>
            </CardHeader>
            <CardContent>
              {userDeposits.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Data</TableHead>
                      <TableHead>Valor</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ação</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {userDeposits.map((deposit) => {
                      const StatusIcon = statusConfig[deposit.status].icon
                      return (
                        <TableRow key={deposit.id}>
                          <TableCell className="text-sm">
                            {formatDate(deposit.createdAt)}
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(deposit.amount)}
                          </TableCell>
                          <TableCell>
                            <Badge variant={statusConfig[deposit.status].variant}>
                              <StatusIcon className="mr-1 h-3 w-3" />
                              {statusConfig[deposit.status].label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            {deposit.status === "pending" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                  setCurrentDeposit(deposit)
                                  setShowPixModal(true)
                                }}
                              >
                                Ver QR Code
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center py-10">
                  <Wallet className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Nenhum depósito realizado ainda
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {currentDeposit && (
        <PixModal
          open={showPixModal}
          onOpenChange={setShowPixModal}
          pixCode={currentDeposit.pixCode}
          pixQrCode={currentDeposit.pixQrCode}
          amount={currentDeposit.amount}
        />
      )}
    </UserLayout>
  )
}

