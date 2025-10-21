"use client"

import { Contest } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trophy, Calendar, Ticket, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

interface ContestCardProps {
  contest: Contest
}

export function ContestCard({ contest }: ContestCardProps) {
  const router = useRouter()

  const statusConfig = {
    active: { label: "Ativo", variant: "default" as const },
    closed: { label: "Encerrado", variant: "secondary" as const },
    awaiting_draw: { label: "Aguardando Sorteio", variant: "outline" as const },
    completed: { label: "Finalizado", variant: "secondary" as const },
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

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL"
    }).format(value)
  }

  const quotaPercentage = (contest.soldQuotas / contest.totalQuotas) * 100

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className="h-full flex flex-col">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-primary" />
                {contest.title}
              </CardTitle>
              <CardDescription className="mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(contest.drawDate)}
                </span>
              </CardDescription>
            </div>
            <Badge variant={statusConfig[contest.status].variant}>
              {statusConfig[contest.status].label}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="flex-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Prêmio</span>
              <span className="text-lg font-bold text-primary">
                {formatCurrency(contest.prize)}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Valor por cota</span>
              <span className="font-semibold">
                {formatCurrency(contest.quotaPrice)}
              </span>
            </div>

            {contest.promotionType && (
              <div className="flex items-center gap-1 text-sm text-green-600 dark:text-green-400">
                <TrendingUp className="h-4 w-4" />
                <span>
                  {contest.promotionType === "percentage"
                    ? `${contest.promotionValue}% de desconto`
                    : `R$ ${contest.promotionValue} de desconto`}
                </span>
              </div>
            )}

            <div className="pt-2">
              <div className="flex items-center justify-between text-sm mb-1">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Ticket className="h-3 w-3" />
                  Cotas vendidas
                </span>
                <span className="font-medium">
                  {contest.soldQuotas} / {contest.totalQuotas}
                </span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${quotaPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </CardContent>
        
        {contest.status === "active" && (
          <CardFooter>
            <Button
              className="w-full"
              onClick={() => router.push(`/contests/${contest.id}`)}
            >
              Participar
            </Button>
          </CardFooter>
        )}

        {contest.status === "completed" && contest.drawnNumbers && (
          <CardFooter>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => router.push("/results")}
            >
              Ver Resultado
            </Button>
          </CardFooter>
        )}
      </Card>
    </motion.div>
  )
}

