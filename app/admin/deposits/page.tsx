"use client"

import { useState } from "react"
import { mockDeposits, mockUsers } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Check, Clock, X } from "lucide-react"

export default function AdminDepositsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredDeposits = mockDeposits.filter(d =>
    statusFilter === "all" || d.status === statusFilter
  )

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

  const totalPaid = mockDeposits.filter(d => d.status === "paid").reduce((sum, d) => sum + d.amount, 0)
  const totalPending = mockDeposits.filter(d => d.status === "pending").reduce((sum, d) => sum + d.amount, 0)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Gestão de Depósitos</h2>
        <p className="text-muted-foreground">Monitore todos os depósitos realizados</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Confirmado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Depósitos pagos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pendente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{formatCurrency(totalPending)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Aguardando pagamento
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total de Transações</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockDeposits.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Todas as transações
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Depósitos</CardTitle>
          <CardDescription>
            <div className="flex items-center gap-2 mt-2">
              <span>Filtrar por status:</span>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="paid">Pagos</SelectItem>
                  <SelectItem value="pending">Pendentes</SelectItem>
                  <SelectItem value="failed">Falhados</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Usuário</TableHead>
                <TableHead>Data</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Código Pix</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDeposits.map((deposit) => {
                const user = mockUsers.find(u => u.id === deposit.userId)
                const StatusIcon = statusConfig[deposit.status].icon
                
                return (
                  <TableRow key={deposit.id}>
                    <TableCell className="font-mono">#{deposit.id}</TableCell>
                    <TableCell className="font-medium">{user?.name || "Usuário"}</TableCell>
                    <TableCell className="text-sm">{formatDate(deposit.createdAt)}</TableCell>
                    <TableCell className="font-semibold">{formatCurrency(deposit.amount)}</TableCell>
                    <TableCell>
                      <Badge variant={statusConfig[deposit.status].variant}>
                        <StatusIcon className="mr-1 h-3 w-3" />
                        {statusConfig[deposit.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {deposit.pixCode.substring(0, 30)}...
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

