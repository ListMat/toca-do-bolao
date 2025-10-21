"use client"

import { mockUsers, getUserBets, getUserDeposits } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Wallet, TrendingUp, User } from "lucide-react"

export default function AdminUsersPage() {
  const users = mockUsers.filter(u => u.role === "user")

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
      year: "numeric"
    })
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const totalBalance = users.reduce((sum, user) => sum + user.balance, 0)

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Gestão de Usuários</h2>
        <p className="text-muted-foreground">Visualize e gerencie todos os usuários</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total de Usuários</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Usuários cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Saldo Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{formatCurrency(totalBalance)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Soma de todos os saldos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Usuários Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {users.filter(u => u.balance > 0).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Com saldo positivo
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Usuários</CardTitle>
          <CardDescription>Todos os usuários registrados no sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuário</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Saldo</TableHead>
                <TableHead>Cadastro</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => {
                const bets = getUserBets(user.id)
                const deposits = getUserDeposits(user.id)
                
                return (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-xs text-muted-foreground">ID: {user.id}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.phone}</TableCell>
                    <TableCell className="text-sm">
                      {user.city && user.state ? `${user.city}, ${user.state}` : "-"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={user.balance > 0 ? "default" : "secondary"}>
                        {formatCurrency(user.balance)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{formatDate(user.createdAt)}</TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm">
                            Ver Detalhes
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <Avatar>
                                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                              </Avatar>
                              {user.name}
                            </DialogTitle>
                            <DialogDescription>
                              Informações detalhadas do usuário
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-muted-foreground">Telefone</p>
                                <p className="font-medium">{user.phone}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Data de Nascimento</p>
                                <p className="font-medium">{user.birthDate || "-"}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Cidade</p>
                                <p className="font-medium">{user.city || "-"}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Estado</p>
                                <p className="font-medium">{user.state || "-"}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Membro desde</p>
                                <p className="font-medium">{formatDate(user.createdAt)}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Saldo Atual</p>
                                <p className="font-medium text-primary">{formatCurrency(user.balance)}</p>
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                              <Card>
                                <CardContent className="pt-6">
                                  <div className="flex items-center gap-2">
                                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-2xl font-bold">{bets.length}</p>
                                      <p className="text-xs text-muted-foreground">Apostas</p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>

                              <Card>
                                <CardContent className="pt-6">
                                  <div className="flex items-center gap-2">
                                    <Wallet className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-2xl font-bold">{deposits.length}</p>
                                      <p className="text-xs text-muted-foreground">Depósitos</p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>

                              <Card>
                                <CardContent className="pt-6">
                                  <div className="flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                      <p className="text-2xl font-bold">
                                        {formatCurrency(
                                          deposits
                                            .filter(d => d.status === "paid")
                                            .reduce((sum, d) => sum + d.amount, 0)
                                        )}
                                      </p>
                                      <p className="text-xs text-muted-foreground">Total Dep.</p>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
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

