"use client"

import { useState } from "react"
import { mockContests, Contest } from "@/lib/mock-data"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { Separator } from "@/components/ui/separator"
import { NumberGrid } from "@/components/user/number-grid"
import { Plus, MoreVertical, Pencil, Trash2, Dice5, Eye } from "lucide-react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export default function AdminContestsPage() {
  const router = useRouter()
  const [contests, setContests] = useState(mockContests)
  const [showDialog, setShowDialog] = useState(false)
  const [showDrawDialog, setShowDrawDialog] = useState(false)
  const [editingContest, setEditingContest] = useState<Contest | null>(null)
  const [selectedContest, setSelectedContest] = useState<Contest | null>(null)
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([])
  
  const [title, setTitle] = useState("")
  const [prize, setPrize] = useState("")
  const [quotaPrice, setQuotaPrice] = useState("")
  const [drawDate, setDrawDate] = useState("")
  const [totalQuotas, setTotalQuotas] = useState("")
  const [status, setStatus] = useState<Contest["status"]>("active")
  const [promotionType, setPromotionType] = useState<"fixed" | "percentage" | "none">("none")
  const [promotionValue, setPromotionValue] = useState("")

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


  const handleOpenDialog = (contest?: Contest) => {
    if (contest) {
      setEditingContest(contest)
      setTitle(contest.title)
      setPrize(String(contest.prize))
      setQuotaPrice(String(contest.quotaPrice))
      setDrawDate(contest.drawDate.split("T")[0])
      setTotalQuotas(String(contest.totalQuotas))
      setStatus(contest.status)
      setPromotionType(contest.promotionType || "none")
      setPromotionValue(String(contest.promotionValue || ""))
    } else {
      setEditingContest(null)
      setTitle("")
      setPrize("")
      setQuotaPrice("")
      setDrawDate("")
      setTotalQuotas("")
      setStatus("active")
      setPromotionType("none")
      setPromotionValue("")
    }
    setShowDialog(true)
  }

  const handleSave = () => {
    const contestData: Contest = {
      id: editingContest?.id || String(contests.length + 1),
      title,
      prize: parseFloat(prize),
      quotaPrice: parseFloat(quotaPrice),
      drawDate: new Date(drawDate).toISOString(),
      status,
      totalQuotas: parseInt(totalQuotas),
      soldQuotas: editingContest?.soldQuotas || 0,
      promotionType: promotionType !== "none" ? promotionType : undefined,
      promotionValue: promotionType !== "none" ? parseFloat(promotionValue) : undefined,
      drawnNumbers: editingContest?.drawnNumbers
    }

    if (editingContest) {
      const index = contests.findIndex(c => c.id === editingContest.id)
      const newContests = [...contests]
      newContests[index] = contestData
      setContests(newContests)
      toast.success("Concurso atualizado com sucesso!")
    } else {
      setContests([...contests, contestData])
      toast.success("Concurso criado com sucesso!")
    }

    setShowDialog(false)
  }

  const handleDelete = (id: string) => {
    setContests(contests.filter(c => c.id !== id))
    toast.success("Concurso excluído com sucesso!")
  }

  const handleDraw = (contest: Contest) => {
    setSelectedContest(contest)
    setDrawnNumbers([])
    setShowDrawDialog(true)
  }

  const handleToggleDrawNumber = (number: number) => {
    if (drawnNumbers.includes(number)) {
      setDrawnNumbers(drawnNumbers.filter(n => n !== number))
    } else if (drawnNumbers.length < 6) {
      setDrawnNumbers([...drawnNumbers, number])
    }
  }

  const handleConfirmDraw = () => {
    if (drawnNumbers.length !== 6) {
      toast.error("Por favor, selecione exatamente 6 dezenas")
      return
    }

    const index = contests.findIndex(c => c.id === selectedContest!.id)
    const newContests = [...contests]
    newContests[index] = {
      ...newContests[index],
      drawnNumbers: drawnNumbers,
      status: "completed"
    }
    setContests(newContests)
    setShowDrawDialog(false)
    toast.success("Sorteio realizado com sucesso!")
    
    // Redirecionar para a página de resultados
    setTimeout(() => {
      router.push(`/admin/contests/${selectedContest!.id}/results`)
    }, 500)
  }

  const handleViewResults = (contest: Contest) => {
    router.push(`/admin/contests/${contest.id}/results`)
  }

  const statusConfig = {
    active: { label: "Ativo", variant: "default" as const },
    closed: { label: "Encerrado", variant: "secondary" as const },
    awaiting_draw: { label: "Aguardando", variant: "outline" as const },
    completed: { label: "Finalizado", variant: "secondary" as const },
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestão de Concursos</h2>
          <p className="text-muted-foreground">Crie e gerencie concursos</p>
        </div>
        <Button onClick={() => handleOpenDialog()}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Concurso
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Todos os Concursos</CardTitle>
          <CardDescription>
            Lista completa de concursos criados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Título</TableHead>
                <TableHead>Prêmio</TableHead>
                <TableHead>Data do Sorteio</TableHead>
                <TableHead>Cotas</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contests.map((contest) => (
                <TableRow key={contest.id}>
                  <TableCell className="font-medium">{contest.title}</TableCell>
                  <TableCell>{formatCurrency(contest.prize)}</TableCell>
                  <TableCell className="text-sm">{formatDate(contest.drawDate)}</TableCell>
                  <TableCell>{contest.soldQuotas} / {contest.totalQuotas}</TableCell>
                  <TableCell>
                    <Badge variant={statusConfig[contest.status].variant}>
                      {statusConfig[contest.status].label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleOpenDialog(contest)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleViewResults(contest)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver Detalhes
                        </DropdownMenuItem>
                        {contest.status === "active" && (
                          <DropdownMenuItem onClick={() => handleDraw(contest)}>
                            <Dice5 className="mr-2 h-4 w-4" />
                            Realizar Sorteio
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem
                          onClick={() => handleDelete(contest.id)}
                          className="text-destructive"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {editingContest ? "Editar Concurso" : "Novo Concurso"}
            </DialogTitle>
            <DialogDescription>
              Preencha os dados do concurso
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">Título</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Mega Bolão da Sorte"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="prize">Prêmio (R$)</Label>
                <Input
                  id="prize"
                  type="number"
                  value={prize}
                  onChange={(e) => setPrize(e.target.value)}
                  placeholder="50000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="quotaPrice">Valor por Cota (R$)</Label>
                <Input
                  id="quotaPrice"
                  type="number"
                  value={quotaPrice}
                  onChange={(e) => setQuotaPrice(e.target.value)}
                  placeholder="25"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="drawDate">Data do Sorteio</Label>
                <Input
                  id="drawDate"
                  type="date"
                  value={drawDate}
                  onChange={(e) => setDrawDate(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="totalQuotas">Total de Cotas</Label>
                <Input
                  id="totalQuotas"
                  type="number"
                  value={totalQuotas}
                  onChange={(e) => setTotalQuotas(e.target.value)}
                  placeholder="2000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as Contest["status"])}>
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="closed">Encerrado</SelectItem>
                  <SelectItem value="awaiting_draw">Aguardando Sorteio</SelectItem>
                  <SelectItem value="completed">Finalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="promotionType">Tipo de Promoção</Label>
              <Select
                value={promotionType}
                onValueChange={(v) => setPromotionType(v as any)}
              >
                <SelectTrigger id="promotionType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Sem promoção</SelectItem>
                  <SelectItem value="percentage">Percentual</SelectItem>
                  <SelectItem value="fixed">Valor fixo</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {promotionType !== "none" && (
              <div className="space-y-2">
                <Label htmlFor="promotionValue">
                  Valor da Promoção {promotionType === "percentage" ? "(%)" : "(R$)"}
                </Label>
                <Input
                  id="promotionValue"
                  type="number"
                  value={promotionValue}
                  onChange={(e) => setPromotionValue(e.target.value)}
                  placeholder={promotionType === "percentage" ? "10" : "5"}
                />
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSave}>
              {editingContest ? "Salvar" : "Criar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal de Sorteio Manual */}
      <Dialog open={showDrawDialog} onOpenChange={setShowDrawDialog}>
        <DialogContent className="sm:max-w-[900px] max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Realizar Sorteio Manual</DialogTitle>
            <DialogDescription>
              Selecione as 6 dezenas sorteadas da Mega Sena (01 a 60)
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">
                Dezenas selecionadas: {drawnNumbers.length}/6
              </div>
              {drawnNumbers.length > 0 && (
                <div className="flex gap-2">
                  {drawnNumbers.sort((a, b) => a - b).map((num) => (
                    <div
                      key={num}
                      className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xs"
                    >
                      {num.toString().padStart(2, '0')}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Separator />

            <ScrollArea className="h-[400px] pr-4">
              <NumberGrid
                selectedNumbers={drawnNumbers}
                onToggleNumber={handleToggleDrawNumber}
                maxSelection={6}
              />
            </ScrollArea>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDrawDialog(false)}>
              Cancelar
            </Button>
            <Button 
              onClick={handleConfirmDraw}
              disabled={drawnNumbers.length !== 6}
            >
              Confirmar Resultado ({drawnNumbers.length}/6)
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  )
}

