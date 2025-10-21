import { Trophy } from "lucide-react"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="h-10 w-10 text-primary" />
            <h1 className="text-3xl font-bold text-primary">Toca do Bolão</h1>
          </div>
          <p className="text-muted-foreground">
            Seu sistema de apostas e concursos online
          </p>
        </div>
        {children}
      </div>
    </div>
  )
}

