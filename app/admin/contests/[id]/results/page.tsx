"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { mockContests, mockBets, mockUsers, Contest } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ArrowLeft, Download, Search, Trophy } from "lucide-react"
import { toast } from "sonner"

export default function ContestResultsPage() {
  const params = useParams()
  const router = useRouter()
  const contestId = params.id as string
  
  const [searchTerm, setSearchTerm] = useState("")
  const [acertosFilter, setAcertosFilter] = useState<string>("all")
  
  const contest = mockContests.find(c => c.id === contestId)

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

  // Função para calcular acertos
  const calculateHits = (selectedNumbers: number[], drawnNumbers: number[]) => {
    return selectedNumbers.filter(num => drawnNumbers.includes(num)).length
  }

  // Função para obter jogadores do concurso com resultados
  const getContestResults = (contestId: string) => {
    const contest = mockContests.find(c => c.id === contestId)
    if (!contest || !contest.drawnNumbers) return []

    const contestBets = mockBets.filter(bet => bet.contestId === contestId)
    const results = contestBets.map(bet => {
      const user = mockUsers.find(u => u.id === bet.userId)
      if (!user) return null

      const totalHits = bet.quotas.reduce((acc, quota) => {
        return acc + calculateHits(quota.selectedNumbers, contest.drawnNumbers!)
      }, 0)

      const maxHits = Math.max(...bet.quotas.map(quota => 
        calculateHits(quota.selectedNumbers, contest.drawnNumbers!)
      ))

      return {
        user,
        bet,
        totalHits,
        maxHits,
        totalValue: bet.totalValue,
        prize: 0
      }
    }).filter(Boolean)

    return results.sort((a, b) => b!.maxHits - a!.maxHits)
  }

  // Função para calcular prêmios
  const calculatePrizes = (results: any[], contest: Contest) => {
    const winners = results.filter(r => r.maxHits === 6)
    if (winners.length === 0) return results

    const prizePerWinner = contest.prize / winners.length
    return results.map(result => ({
      ...result,
      prize: result.maxHits === 6 ? prizePerWinner : 0
    }))
  }

  // Função para exportar CSV
  const exportToCSV = (results: any[], contest: Contest) => {
    const csvContent = [
      ['Nome', 'Cidade', 'WhatsApp', 'Números Jogados', 'Acertos', 'Valor Apostado', 'Prêmio'],
      ...results.map(result => [
        result.user.name,
        `${result.user.city || ''} ${result.user.state || ''}`.trim(),
        result.user.phone,
        result.bet.quotas.map(q => q.selectedNumbers.join(' ')).join(' | '),
        result.maxHits,
        result.totalValue,
        result.prize
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `resultados-${contest.title.replace(/\s+/g, '-').toLowerCase()}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
    toast.success("CSV exportado com sucesso!")
  }

  if (!contest) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-10">
            <p className="text-muted-foreground">Concurso não encontrado</p>
            <Button onClick={() => router.push("/admin/contests")} className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  let results = getContestResults(contestId)
  results = calculatePrizes(results, contest)

  // Aplicar filtros
  if (searchTerm) {
    results = results.filter(r => 
      r.user.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }

  if (acertosFilter !== "all") {
    results = results.filter(r => r.maxHits === parseInt(acertosFilter))
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={() => router.push("/admin/contests")}
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Trophy className="h-8 w-8 text-primary" />
              Resultados do Concurso
            </h2>
            <p className="text-muted-foreground mt-1">
              {contest.title} - {formatDate(contest.drawDate)}
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={() => exportToCSV(results, contest)}
        >
          <Download className="mr-2 h-4 w-4" />
          Exportar CSV
        </Button>
      </div>

      {/* Informações do Concurso */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{contest.title}</CardTitle>
              <CardDescription className="text-base mt-2">
                Prêmio Total: <span className="font-semibold text-foreground text-lg">{formatCurrency(contest.prize)}</span>
              </CardDescription>
            </div>
            <Badge variant={contest.status === "completed" ? "secondary" : "default"} className="text-sm px-3 py-1">
              {contest.status === "completed" ? "Finalizado" : "Em andamento"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {contest.drawnNumbers ? (
            <div className="space-y-3">
              <Label className="text-base font-semibold">Dezenas Sorteadas:</Label>
              <div className="flex gap-3 flex-wrap">
                {contest.drawnNumbers.slice(0, 6).map((number, index) => (
                  <div
                    key={index}
                    className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 flex items-center justify-center font-bold text-lg shadow-lg border-2 border-green-200 dark:border-green-700"
                  >
                    {number.toString().padStart(2, '0')}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">Sorteio ainda não realizado</p>
          )}
        </CardContent>
      </Card>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros</CardTitle>
          <CardDescription>Refine sua busca pelos jogadores</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Buscar por nome</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Digite o nome do jogador..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="acertos">Filtrar por acertos</Label>
              <Select value={acertosFilter} onValueChange={setAcertosFilter}>
                <SelectTrigger id="acertos">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os acertos</SelectItem>
                  <SelectItem value="6">6 acertos</SelectItem>
                  <SelectItem value="5">5 acertos</SelectItem>
                  <SelectItem value="4">4 acertos</SelectItem>
                  <SelectItem value="3">3 acertos</SelectItem>
                  <SelectItem value="2">2 acertos</SelectItem>
                  <SelectItem value="1">1 acerto</SelectItem>
                  <SelectItem value="0">0 acertos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Jogadores */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Jogadores</CardTitle>
          <CardDescription>
            {results.length} {results.length === 1 ? 'jogador encontrado' : 'jogadores encontrados'} • Ordenados por número de acertos
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="w-full">
            <div className="min-w-[1100px]">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[300px]">Jogador</TableHead>
                    <TableHead className="min-w-[450px]">Números Jogados</TableHead>
                    <TableHead className="text-center w-[120px]">Acertos</TableHead>
                    <TableHead className="text-right w-[140px]">Valor Apostado</TableHead>
                    <TableHead className="text-right w-[140px]">Prêmio</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {results.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                        <div className="flex flex-col items-center gap-2">
                          <Search className="h-10 w-10 text-muted-foreground/50" />
                          <p>Nenhum jogador encontrado</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    results.map((result, index) => (
                      <TableRow key={index} className="hover:bg-muted/50">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">
                              {result.user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                            </div>
                            <div className="flex flex-col">
                              <span className="font-semibold text-base">{result.user.name}</span>
                              <div className="flex flex-col gap-0.5 text-xs text-muted-foreground mt-1">
                                {result.user.city && result.user.state && (
                                  <span className="flex items-center gap-1">
                                    <span>📍</span>
                                    {result.user.city}, {result.user.state}
                                  </span>
                                )}
                                <span className="flex items-center gap-1">
                                  <span>📱</span>
                                  {result.user.phone}
                                </span>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-3">
                            {result.bet.quotas.map((quota, qIndex) => (
                              <div key={qIndex} className="flex items-start gap-2">
                                <span className="text-xs font-semibold text-muted-foreground min-w-[60px] pt-1">
                                  Cota {quota.quotaNumber}:
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                  {quota.selectedNumbers.slice(0, 16).map((num, numIndex) => (
                                    <span
                                      key={numIndex}
                                      className={`inline-flex items-center justify-center w-7 h-7 rounded-md text-xs font-semibold transition-colors ${
                                        contest.drawnNumbers?.includes(num)
                                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 ring-2 ring-green-500/50'
                                          : 'bg-muted text-muted-foreground'
                                      }`}
                                    >
                                      {num.toString().padStart(2, '0')}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge 
                            variant={result.maxHits >= 4 ? "default" : "secondary"}
                            className="font-semibold text-sm px-3 py-1"
                          >
                            {result.maxHits} {result.maxHits === 1 ? 'acerto' : 'acertos'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-semibold text-base">
                          {formatCurrency(result.totalValue)}
                        </TableCell>
                        <TableCell className="text-right">
                          {result.prize > 0 ? (
                            <div className="flex flex-col items-end">
                              <span className="font-bold text-green-600 dark:text-green-400 text-base">
                                {formatCurrency(result.prize)}
                              </span>
                              <span className="text-xs text-muted-foreground">Vencedor!</span>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}

