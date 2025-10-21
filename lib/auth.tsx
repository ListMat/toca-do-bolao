"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, getUserByPhone, mockUsers } from "./mock-data"

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (phone: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
  updateUser: (userData: Partial<User>) => void
  updateBalance: (amount: number) => void
}

interface RegisterData {
  name: string
  phone: string
  password: string
  city?: string
  state?: string
  birthDate?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("toca_user")
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)
      setIsAuthenticated(true)
    }
  }, [])

  const login = async (phone: string, password: string): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))

    const foundUser = getUserByPhone(phone)
    
    if (foundUser && foundUser.password === password) {
      setUser(foundUser)
      setIsAuthenticated(true)
      localStorage.setItem("toca_user", JSON.stringify(foundUser))
      return true
    }
    
    return false
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500))

    // Check if phone already exists
    const existingUser = getUserByPhone(userData.phone)
    if (existingUser) {
      return false
    }

    // Create new user
    const newUser: User = {
      id: String(mockUsers.length + 1),
      name: userData.name,
      phone: userData.phone,
      password: userData.password,
      role: "user",
      balance: 0,
      city: userData.city,
      state: userData.state,
      birthDate: userData.birthDate,
      createdAt: new Date().toISOString()
    }

    // Add to mock users (in real app, this would be an API call)
    mockUsers.push(newUser)
    
    return true
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem("toca_user")
    router.push("/login")
  }

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      localStorage.setItem("toca_user", JSON.stringify(updatedUser))
      
      // Update in mock data
      const userIndex = mockUsers.findIndex(u => u.id === user.id)
      if (userIndex !== -1) {
        mockUsers[userIndex] = updatedUser
      }
    }
  }

  const updateBalance = (amount: number) => {
    if (user) {
      const updatedUser = { ...user, balance: user.balance + amount }
      setUser(updatedUser)
      localStorage.setItem("toca_user", JSON.stringify(updatedUser))
      
      // Update in mock data
      const userIndex = mockUsers.findIndex(u => u.id === user.id)
      if (userIndex !== -1) {
        mockUsers[userIndex] = updatedUser
      }
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout,
        updateUser,
        updateBalance
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

// Protected Route Component
export function ProtectedRoute({
  children,
  requireAdmin = false
}: {
  children: React.ReactNode
  requireAdmin?: boolean
}) {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
    } else if (requireAdmin && user?.role !== "admin") {
      router.push("/dashboard")
    }
  }, [isAuthenticated, user, requireAdmin, router])

  if (!isAuthenticated || (requireAdmin && user?.role !== "admin")) {
    return null
  }

  return <>{children}</>
}

