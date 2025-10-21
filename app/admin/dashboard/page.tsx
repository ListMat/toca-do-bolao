"use client"

import { mockUsers, mockContests, mockBets, mockDeposits } from "@/lib/mock-data"
import { StatsCard } from "@/components/admin/stats-cards"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Users, Trophy, DollarSign, TrendingUp } from "lucide-react"

export default function AdminDashboardPage() {
  const totalUsers = mockUsers.filter(u => u.role === "user").length
  const activeContests = mockContests.filter(c => c.status === "active").length
  const totalBets = mockBets.reduce((sum, bet) => sum + bet.totalValue, 0)
  const totalPrizes = mockContests.reduce((sum, contest) => sum + contest.prize, 0)
  const paidDeposits = mockDeposits.filter(d => d.status === "paid")
  const totalDeposited = paidDeposits.reduce((sum, d) => sum + d.amount, 0)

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
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  const recentBets = mockBets.slice(-10).reverse()

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Administrativo</h2>
        <p className="text-muted-foreground">Visão geral do sistema Toca do Bolão</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total de Jogadores"
          value={totalUsers}
          description="Usuários registrados"
          icon={Users}
          trend={{ value: "+12.5%", positive: true }}
        />
        <StatsCard
          title="Concursos Ativos"
          value={activeContests}
          description="Concursos abertos para apostas"
          icon={Trophy}
        />
        <StatsCard
          title="Total Apostado"
          value={formatCurrency(totalBets)}
          description="Valor total em apostas"
          icon={DollarSign}
          trend={{ value: "+20.1%", positive: true }}
        />
        <StatsCard
          title="Total em Prêmios"
          value={formatCurrency(totalPrizes)}
          description="Soma de todos os prêmios"
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Últimas Apostas</CardTitle>
            <CardDescription>Apostas mais recentes realizadas</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Concurso</TableHead>
                  <TableHead>Cotas</TableHead>
                  <TableHead className="text-right">Valor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentBets.map((bet) => {
                  const user = mockUsers.find(u => u.id === bet.userId)
                  const contest = mockContests.find(c => c.id === bet.contestId)
                  
                  return (
                    <TableRow key={bet.id}>
                      <TableCell className="font-medium">
                        {user?.name || "Usuário"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {contest?.title || "Concurso"}
                      </TableCell>
                      <TableCell>{bet.quotas.length}</TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(bet.totalValue)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Depósitos Recentes</CardTitle>
            <CardDescription>Últimas transações de depósito</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Valor</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockDeposits.slice(-10).reverse().map((deposit) => {
                  const user = mockUsers.find(u => u.id === deposit.userId)
                  
                  return (
                    <TableRow key={deposit.id}>
                      <TableCell className="font-medium">
                        {user?.name || "Usuário"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(deposit.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            deposit.status === "paid"
                              ? "default"
                              : deposit.status === "pending"
                              ? "outline"
                              : "destructive"
                          }
                        >
                          {deposit.status === "paid" && "Pago"}
                          {deposit.status === "pending" && "Pendente"}
                          {deposit.status === "failed" && "Falhou"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(deposit.amount)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Taxa de Conversão</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">78.5%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Usuários que fazem apostas após depositar
            </p>
            <div className="mt-4 h-2 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[78.5%]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ticket Médio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {formatCurrency(totalBets / mockBets.length)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Valor médio por aposta
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Total Depositado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {formatCurrency(totalDeposited)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {paidDeposits.length} depósitos confirmados
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

