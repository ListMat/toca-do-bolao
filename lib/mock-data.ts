// Mock Data for Toca do Bolão System

export interface User {
  id: string
  name: string
  phone: string
  password: string
  role: "user" | "admin"
  balance: number
  city?: string
  state?: string
  birthDate?: string
  createdAt: string
}

export interface Contest {
  id: string
  title: string
  prize: number
  quotaPrice: number
  drawDate: string
  status: "active" | "closed" | "awaiting_draw" | "completed"
  promotionType?: "fixed" | "percentage"
  promotionValue?: number
  drawnNumbers?: number[]
  totalQuotas: number
  soldQuotas: number
}

export interface Bet {
  id: string
  userId: string
  contestId: string
  quotas: Array<{
    quotaNumber: number
    selectedNumbers: number[]
  }>
  totalValue: number
  createdAt: string
  status: "active" | "winner" | "loser"
  prize?: number
}

export interface Deposit {
  id: string
  userId: string
  amount: number
  status: "pending" | "paid" | "failed"
  pixCode: string
  pixQrCode: string
  createdAt: string
  paidAt?: string
}

export interface Notification {
  id: string
  userId: string
  type: "bet_confirmed" | "deposit_approved" | "new_contest" | "contest_result"
  title: string
  message: string
  read: boolean
  createdAt: string
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: "1",
    name: "João Silva",
    phone: "11999887766",
    password: "123456",
    role: "user",
    balance: 250.50,
    city: "São Paulo",
    state: "SP",
    birthDate: "1990-05-15",
    createdAt: "2024-01-10T10:00:00Z"
  },
  {
    id: "2",
    name: "Maria Santos",
    phone: "11988776655",
    password: "123456",
    role: "user",
    balance: 100.00,
    city: "Rio de Janeiro",
    state: "RJ",
    birthDate: "1985-08-22",
    createdAt: "2024-01-15T14:30:00Z"
  },
  {
    id: "admin",
    name: "Admin Toca do Bolão",
    phone: "11900000000",
    password: "admin123",
    role: "admin",
    balance: 0,
    createdAt: "2024-01-01T00:00:00Z"
  }
]

// Mock Contests
export const mockContests: Contest[] = [
  {
    id: "1",
    title: "Mega Bolão da Sorte",
    prize: 50000,
    quotaPrice: 25,
    drawDate: "2025-10-25T20:00:00Z",
    status: "active",
    promotionType: "percentage",
    promotionValue: 10,
    totalQuotas: 2000,
    soldQuotas: 1250
  },
  {
    id: "2",
    title: "Super Bolão de Outubro",
    prize: 30000,
    quotaPrice: 20,
    drawDate: "2025-10-22T20:00:00Z",
    status: "active",
    promotionType: "fixed",
    promotionValue: 5,
    totalQuotas: 1500,
    soldQuotas: 890
  },
  {
    id: "3",
    title: "Bolão Especial",
    prize: 75000,
    quotaPrice: 30,
    drawDate: "2025-10-30T20:00:00Z",
    status: "awaiting_draw",
    totalQuotas: 2500,
    soldQuotas: 2500
  },
  {
    id: "4",
    title: "Bolão de Setembro",
    prize: 40000,
    quotaPrice: 25,
    drawDate: "2025-09-30T20:00:00Z",
    status: "completed",
    drawnNumbers: [5, 12, 23, 34, 45, 56, 67, 78, 89, 90, 15, 25, 35, 48, 58, 68],
    totalQuotas: 1600,
    soldQuotas: 1600
  },
  {
    id: "5",
    title: "Grande Bolão de Agosto",
    prize: 60000,
    quotaPrice: 30,
    drawDate: "2025-08-31T20:00:00Z",
    status: "completed",
    drawnNumbers: [3, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91, 98, 11],
    totalQuotas: 2000,
    soldQuotas: 2000
  }
]

// Mock Bets
export const mockBets: Bet[] = [
  {
    id: "1",
    userId: "1",
    contestId: "1",
    quotas: [
      {
        quotaNumber: 1,
        selectedNumbers: [1, 5, 12, 23, 34, 45, 56, 67, 78, 89, 90, 15, 25, 35, 48, 58]
      },
      {
        quotaNumber: 2,
        selectedNumbers: [2, 8, 14, 26, 38, 42, 54, 66, 72, 81, 92, 16, 28, 39, 47, 59]
      }
    ],
    totalValue: 45,
    createdAt: "2025-10-15T10:30:00Z",
    status: "active"
  },
  {
    id: "2",
    userId: "1",
    contestId: "4",
    quotas: [
      {
        quotaNumber: 1,
        selectedNumbers: [5, 12, 23, 34, 45, 56, 67, 78, 89, 90, 15, 25, 35, 48, 58, 68]
      }
    ],
    totalValue: 25,
    createdAt: "2025-09-20T14:20:00Z",
    status: "winner",
    prize: 5000
  },
  {
    id: "3",
    userId: "2",
    contestId: "1",
    quotas: [
      {
        quotaNumber: 1,
        selectedNumbers: [3, 9, 18, 27, 36, 45, 54, 63, 72, 81, 90, 11, 22, 33, 44, 55]
      }
    ],
    totalValue: 22.5,
    createdAt: "2025-10-16T09:15:00Z",
    status: "active"
  }
]

// Mock Deposits
export const mockDeposits: Deposit[] = [
  {
    id: "1",
    userId: "1",
    amount: 100,
    status: "paid",
    pixCode: "00020126580014br.gov.bcb.pix0136a1b2c3d4-e5f6-7890-abcd-1234567890ab5204000053039865802BR5925TOCA DO BOLAO LTDA6009SAO PAULO62070503***63041D3E",
    pixQrCode: "https://placehold.co/300x300/6366f1/white?text=QR+CODE+PIX",
    createdAt: "2025-10-10T08:00:00Z",
    paidAt: "2025-10-10T08:05:32Z"
  },
  {
    id: "2",
    userId: "1",
    amount: 200,
    status: "paid",
    pixCode: "00020126580014br.gov.bcb.pix0136b2c3d4e5-f6g7-8901-bcde-2345678901bc5204000053039865802BR5925TOCA DO BOLAO LTDA6009SAO PAULO62070503***63042E4F",
    pixQrCode: "https://placehold.co/300x300/6366f1/white?text=QR+CODE+PIX",
    createdAt: "2025-10-15T10:00:00Z",
    paidAt: "2025-10-15T10:03:15Z"
  },
  {
    id: "3",
    userId: "2",
    amount: 50,
    status: "pending",
    pixCode: "00020126580014br.gov.bcb.pix0136c3d4e5f6-g7h8-9012-cdef-3456789012cd5204000053039865802BR5925TOCA DO BOLAO LTDA6009SAO PAULO62070503***63043F5G",
    pixQrCode: "https://placehold.co/300x300/6366f1/white?text=QR+CODE+PIX",
    createdAt: "2025-10-18T15:30:00Z"
  },
  {
    id: "4",
    userId: "1",
    amount: 75,
    status: "failed",
    pixCode: "00020126580014br.gov.bcb.pix0136d4e5f6g7-h8i9-0123-defg-4567890123de5204000053039865802BR5925TOCA DO BOLAO LTDA6009SAO PAULO62070503***63044G6H",
    pixQrCode: "https://placehold.co/300x300/6366f1/white?text=QR+CODE+PIX",
    createdAt: "2025-10-12T12:00:00Z"
  }
]

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: "1",
    userId: "1",
    type: "bet_confirmed",
    title: "Aposta Confirmada",
    message: "Sua aposta no concurso 'Mega Bolão da Sorte' foi confirmada com sucesso!",
    read: false,
    createdAt: "2025-10-15T10:31:00Z"
  },
  {
    id: "2",
    userId: "1",
    type: "deposit_approved",
    title: "Depósito Aprovado",
    message: "Seu depósito de R$ 200,00 foi aprovado e creditado em sua conta.",
    read: false,
    createdAt: "2025-10-15T10:03:30Z"
  },
  {
    id: "3",
    userId: "1",
    type: "new_contest",
    title: "Novo Concurso Disponível",
    message: "O concurso 'Bolão Especial' está aberto para apostas!",
    read: true,
    createdAt: "2025-10-14T09:00:00Z"
  },
  {
    id: "4",
    userId: "1",
    type: "contest_result",
    title: "Resultado do Sorteio",
    message: "Parabéns! Você ganhou R$ 5.000,00 no 'Bolão de Setembro'!",
    read: true,
    createdAt: "2025-10-01T20:15:00Z"
  },
  {
    id: "5",
    userId: "2",
    type: "bet_confirmed",
    title: "Aposta Confirmada",
    message: "Sua aposta no concurso 'Mega Bolão da Sorte' foi confirmada com sucesso!",
    read: false,
    createdAt: "2025-10-16T09:16:00Z"
  }
]

// Helper functions
export function getUserById(id: string): User | undefined {
  return mockUsers.find(user => user.id === id)
}

export function getUserByPhone(phone: string): User | undefined {
  return mockUsers.find(user => user.phone === phone)
}

export function getContestById(id: string): Contest | undefined {
  return mockContests.find(contest => contest.id === id)
}

export function getUserBets(userId: string): Bet[] {
  return mockBets.filter(bet => bet.userId === userId)
}

export function getUserDeposits(userId: string): Deposit[] {
  return mockDeposits.filter(deposit => deposit.userId === userId)
}

export function getUserNotifications(userId: string): Notification[] {
  return mockNotifications.filter(notification => notification.userId === userId)
}

export function getActiveContests(): Contest[] {
  return mockContests.filter(contest => contest.status === "active")
}

export function getClosedContests(): Contest[] {
  return mockContests.filter(contest => contest.status === "completed")
}

