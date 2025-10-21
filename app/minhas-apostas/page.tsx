"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth"
import { mockBets, mockContests, mockUsers, getContestById } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ArrowLeft, Clock, Trophy, XCircle, CheckCircle, Calendar, Wallet, Eye } from "lucide-react"
import { useRouter } from "next/navigation"

type FilterType = "all" | "active" | "completed" | "winner"

export default function MinhasApostasPage() {
  const router = useRouter()
  const { user } = useAuth()
  const [filter, setFilter] = useState<FilterType>("all")
  const [selectedBet, setSelectedBet] = useState<any>(null)

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Acesso negado</h2>
          <Button onClick={() => router.push("/login")}>Fazer Login</Button>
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
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    })
  }

  // Função para calcular acertos
  const calculateHits = (selectedNumbers: number[], drawnNumbers: number[]) => {
    return selectedNumbers.filter(num => drawnNumbers.includes(num)).length
  }

  // Obter status da aposta
  const getBetStatus = (bet: any, contest: any) => {
    if (!contest.drawnNumbers) {
      return contest.status === "active" ? "active" : "awaiting"
    }
    
    // Verificar se ganhou
    const hasWinner = bet.quotas.some((quota: any) => {
      const hits = calculateHits(quota.selectedNumbers, contest.drawnNumbers)
      return hits === 6
    })

    if (hasWinner) return "winner"
    return "loser"
  }

  const getStatusConfig = (status: string) => {
    const configs = {
      active: {
        label: "Em Andamento",
        color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
        icon: Clock
      },
      awaiting: {
        label: "Aguardando Sorteio",
        color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300",
        icon: Clock
      },
      winner: {
        label: "Premiada",
        color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
        icon: Trophy
      },
      loser: {
        label: "Não Premiada",
        color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
        icon: XCircle
      }
    }
    return configs[status as keyof typeof configs] || configs.active
  }

  // Filtrar apostas do usuário
  const userBets = mockBets
    .filter(bet => bet.userId === user.id)
    .map(bet => {
      const contest = getContestById(bet.contestId)
      const status = contest ? getBetStatus(bet, contest) : "active"
      return { ...bet, contest, status }
    })

  const filteredBets = userBets.filter(bet => {
    if (filter === "all") return true
    if (filter === "active") return bet.status === "active" || bet.status === "awaiting"
    if (filter === "completed") return bet.status === "winner" || bet.status === "loser"
    if (filter === "winner") return bet.status === "winner"
    return true
  })

  // Calcular total de acertos e prêmio
  const getBetDetails = (bet: any) => {
    if (!bet.contest?.drawnNumbers) return null

    const quotaResults = bet.quotas.map((quota: any) => {
      const hits = calculateHits(quota.selectedNumbers, bet.contest.drawnNumbers)
      return { ...quota, hits }
    })

    const maxHits = Math.max(...quotaResults.map((q: any) => q.hits))
    const hasWinner = maxHits === 6
    
    // Calcular prêmio (simplificado - dividir entre vencedores)
    let prize = 0
    if (hasWinner) {
      const totalWinners = mockBets
        .filter(b => b.contestId === bet.contestId)
        .filter(b => {
          return b.quotas.some((q: any) => 
            calculateHits(q.selectedNumbers, bet.contest.drawnNumbers) === 6
          )
        }).length
      
      prize = bet.contest.prize / totalWinners
    }

    return {
      quotaResults,
      maxHits,
      hasWinner,
      prize
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto">
          <div className="flex h-14 items-center px-4 gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/dashboard")}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-lg font-semibold">Minhas Apostas</h1>
              <p className="text-xs text-muted-foreground">
                Acompanhe o histórico das suas apostas e resultados
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4 md:p-6 max-w-6xl">
        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterType)} className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">
                  Todas ({userBets.length})
                </TabsTrigger>
                <TabsTrigger value="active">
                  Em Andamento ({userBets.filter(b => b.status === "active" || b.status === "awaiting").length})
                </TabsTrigger>
                <TabsTrigger value="completed">
                  Finalizadas ({userBets.filter(b => b.status === "winner" || b.status === "loser").length})
                </TabsTrigger>
                <TabsTrigger value="winner">
                  Premiadas ({userBets.filter(b => b.status === "winner").length})
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardContent>
        </Card>

        {/* Bets List */}
        {filteredBets.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Trophy className="h-16 w-16 text-muted-foreground/50 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Nenhuma aposta encontrada</h3>
              <p className="text-muted-foreground text-center mb-6">
                {filter === "all" 
                  ? "Você ainda não fez nenhuma aposta."
                  : "Não há apostas nesta categoria no momento."}
              </p>
              <Button onClick={() => router.push("/dashboard")}>
                Fazer uma Aposta
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredBets.map((bet) => {
              const statusConfig = getStatusConfig(bet.status)
              const StatusIcon = statusConfig.icon

              return (
                <Card key={bet.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <Trophy className="h-5 w-5 text-primary" />
                          {bet.contest?.title || "Concurso"}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4 mt-2 text-sm">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {formatDate(bet.createdAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Wallet className="h-3.5 w-3.5" />
                            {formatCurrency(bet.totalValue)}
                          </span>
                        </CardDescription>
                      </div>
                      <Badge className={statusConfig.color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {statusConfig.label}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-6 text-sm">
                        <div>
                          <p className="text-muted-foreground">Cotas Jogadas</p>
                          <p className="font-semibold">{bet.quotas.length} {bet.quotas.length === 1 ? 'cota' : 'cotas'}</p>
                        </div>
                        {bet.contest?.drawnNumbers && (
                          <div>
                            <p className="text-muted-foreground">Melhor Resultado</p>
                            <p className="font-semibold">
                              {(() => {
                                const details = getBetDetails(bet)
                                return details ? `${details.maxHits} acertos` : "-"
                              })()}
                            </p>
                          </div>
                        )}
                        {bet.status === "winner" && (
                          <div>
                            <p className="text-muted-foreground">Prêmio</p>
                            <p className="font-bold text-green-600 dark:text-green-400">
                              {formatCurrency(getBetDetails(bet)?.prize || 0)}
                            </p>
                          </div>
                        )}
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setSelectedBet(bet)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalhes
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* Bet Details Modal */}
      <Dialog open={!!selectedBet} onOpenChange={() => setSelectedBet(null)}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <Trophy className="h-5 w-5 text-primary" />
              Detalhes da Aposta
            </DialogTitle>
            <DialogDescription>
              {selectedBet?.contest?.title}
            </DialogDescription>
          </DialogHeader>

          {selectedBet && (
            <ScrollArea className="max-h-[calc(90vh-200px)]">
              <div className="space-y-6 pr-4">
                {/* Info Card */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Data da Aposta</p>
                        <p className="text-sm font-semibold">{formatDate(selectedBet.createdAt)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Data do Sorteio</p>
                        <p className="text-sm font-semibold">
                          {selectedBet.contest?.drawDate 
                            ? formatDate(selectedBet.contest.drawDate)
                            : "-"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Valor Total</p>
                        <p className="text-sm font-semibold">{formatCurrency(selectedBet.totalValue)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Status</p>
                        {(() => {
                          const statusConfig = getStatusConfig(selectedBet.status)
                          const StatusIcon = statusConfig.icon
                          return (
                            <Badge className={`${statusConfig.color} text-xs`}>
                              <StatusIcon className="h-3 w-3 mr-1" />
                              {statusConfig.label}
                            </Badge>
                          )
                        })()}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Drawn Numbers */}
                {selectedBet.contest?.drawnNumbers && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Números Sorteados</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2 flex-wrap">
                        {selectedBet.contest.drawnNumbers.slice(0, 6).map((num: number, idx: number) => (
                          <div
                            key={idx}
                            className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 flex items-center justify-center font-bold text-sm shadow-md"
                          >
                            {num.toString().padStart(2, '0')}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Winner Banner */}
                {selectedBet.status === "winner" && (
                  <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                          <Trophy className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-green-700 dark:text-green-300">
                            Parabéns! Você Ganhou!
                          </h3>
                          <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {formatCurrency(getBetDetails(selectedBet)?.prize || 0)}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Quotas */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Suas Cotas</h3>
                  {selectedBet.quotas.map((quota: any, index: number) => {
                    const details = getBetDetails(selectedBet)
                    const quotaResult = details?.quotaResults[index]
                    const hits = quotaResult?.hits || 0

                    return (
                      <Card key={index}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-base">
                              Cota {quota.quotaNumber}:
                            </CardTitle>
                            {selectedBet.contest?.drawnNumbers && (
                              <Badge variant={hits >= 4 ? "default" : "secondary"}>
                                {hits} {hits === 1 ? 'acerto' : 'acertos'}
                              </Badge>
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {quota.selectedNumbers.map((num: number, numIdx: number) => (
                              <div
                                key={numIdx}
                                className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                                  selectedBet.contest?.drawnNumbers?.includes(num)
                                    ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 ring-2 ring-green-500 shadow-md'
                                    : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                                }`}
                              >
                                {num.toString().padStart(2, '0')}
                              </div>
                            ))}
                          </div>
                          {hits === 6 && (
                            <div className="mt-4 p-3 bg-green-100 dark:bg-green-900 rounded-lg flex items-center gap-2">
                              <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
                              <p className="text-sm font-semibold text-green-700 dark:text-green-300">
                                Esta cota foi premiada!
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            </ScrollArea>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedBet(null)}>
              Fechar
            </Button>
            {selectedBet?.contest && (
              <Button onClick={() => {
                setSelectedBet(null)
                router.push(`/contests/${selectedBet.contest.id}`)
              }}>
                Ver Concurso Completo
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

