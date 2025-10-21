"use client"

import { useAuth } from "@/lib/auth"
import { getClosedContests, getUserBets } from "@/lib/mock-data"
import { UserLayout } from "@/components/user/user-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Trophy, Calendar, TrendingUp } from "lucide-react"

export default function ResultsPage() {
  const { user } = useAuth()

  if (!user) {
    return null
  }

  const closedContests = getClosedContests()
  const userBets = getUserBets(user.id)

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
      year: "numeric"
    })
  }

  return (
    <UserLayout title="Resultados">
      <div className="p-6 space-y-6">
        <div>
          <h2 className="text-2xl font-bold mb-2">Resultados dos Sorteios</h2>
          <p className="text-muted-foreground">
            Confira os números sorteados e os ganhadores dos concursos encerrados
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {closedContests.map((contest) => {
            const userBet = userBets.find(bet => bet.contestId === contest.id)
            
            return (
              <AccordionItem key={contest.id} value={contest.id} className="border rounded-lg">
                <Card>
                  <AccordionTrigger className="hover:no-underline px-6 py-4">
                    <div className="flex items-start justify-between w-full pr-4">
                      <div className="text-left">
                        <div className="flex items-center gap-2 mb-1">
                          <Trophy className="h-5 w-5 text-primary" />
                          <h3 className="text-lg font-semibold">{contest.title}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Sorteio realizado em {formatDate(contest.drawDate)}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <Badge variant="secondary">Encerrado</Badge>
                        <span className="text-sm font-semibold text-primary">
                          Prêmio: {formatCurrency(contest.prize)}
                        </span>
                      </div>
                    </div>
                  </AccordionTrigger>
                  
                  <AccordionContent>
                    <CardContent className="space-y-6 pt-4">
                      {contest.drawnNumbers && (
                        <div>
                          <h4 className="text-sm font-semibold mb-3">Números Sorteados</h4>
                          <div className="flex flex-wrap gap-2">
                            {contest.drawnNumbers.map((number) => (
                              <Badge
                                key={number}
                                variant="default"
                                className="text-base px-3 py-1"
                              >
                                {number.toString().padStart(2, "0")}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {userBet && (
                        <div className="border-t pt-4">
                          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
                            Sua Participação
                            {userBet.status === "winner" && (
                              <Badge variant="default" className="bg-green-600">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Ganhador!
                              </Badge>
                            )}
                          </h4>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <p className="text-muted-foreground">Cotas apostadas</p>
                                <p className="font-medium">{userBet.quotas.length}</p>
                              </div>
                              <div>
                                <p className="text-muted-foreground">Valor apostado</p>
                                <p className="font-medium">{formatCurrency(userBet.totalValue)}</p>
                              </div>
                            </div>

                            {userBet.status === "winner" && userBet.prize && (
                              <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg">
                                <p className="text-green-900 dark:text-green-100 font-semibold flex items-center gap-2">
                                  <Trophy className="h-5 w-5" />
                                  Parabéns! Você ganhou {formatCurrency(userBet.prize)}
                                </p>
                              </div>
                            )}

                            <div>
                              <h5 className="text-sm font-medium mb-2">Seus números:</h5>
                              {userBet.quotas.map((quota) => (
                                <div key={quota.quotaNumber} className="mb-3">
                                  <p className="text-xs text-muted-foreground mb-1">
                                    Cota {quota.quotaNumber}
                                  </p>
                                  <div className="flex flex-wrap gap-1">
                                    {quota.selectedNumbers.map((number) => {
                                      const isWinning = contest.drawnNumbers?.includes(number)
                                      return (
                                        <Badge
                                          key={number}
                                          variant={isWinning ? "default" : "outline"}
                                          className={isWinning ? "bg-green-600" : ""}
                                        >
                                          {number.toString().padStart(2, "0")}
                                        </Badge>
                                      )
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {!userBet && (
                        <div className="border-t pt-4">
                          <p className="text-sm text-muted-foreground text-center py-4">
                            Você não participou deste concurso
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            )
          })}
        </Accordion>

        {closedContests.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-10">
              <Trophy className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Nenhum concurso encerrado ainda
              </p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Histórico de Apostas</CardTitle>
            <CardDescription>Todas as suas apostas realizadas</CardDescription>
          </CardHeader>
          <CardContent>
            {userBets.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead>Concurso</TableHead>
                    <TableHead>Cotas</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userBets.map((bet) => {
                    const contest = closedContests.find(c => c.id === bet.contestId) || 
                                  { title: "Concurso Ativo" }
                    
                    return (
                      <TableRow key={bet.id}>
                        <TableCell className="text-sm">
                          {formatDate(bet.createdAt)}
                        </TableCell>
                        <TableCell>{contest.title}</TableCell>
                        <TableCell>{bet.quotas.length}</TableCell>
                        <TableCell className="font-medium">
                          {formatCurrency(bet.totalValue)}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              bet.status === "winner"
                                ? "default"
                                : bet.status === "active"
                                ? "outline"
                                : "secondary"
                            }
                            className={bet.status === "winner" ? "bg-green-600" : ""}
                          >
                            {bet.status === "winner" && "Ganhador"}
                            {bet.status === "active" && "Ativo"}
                            {bet.status === "loser" && "Não premiado"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-10">
                <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Nenhuma aposta realizada ainda
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </UserLayout>
  )
}

