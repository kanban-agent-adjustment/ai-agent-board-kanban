"use client"

import { useState } from "react"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ChatInterface } from "@/components/chat-interface"
import { KanbanBoard } from "@/components/kanban-board"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 2,
    },
  },
})

export default function Home() {
  const [showBoard, setShowBoard] = useState(false)
  const [initialInput, setInitialInput] = useState("")

  const handleChatSubmit = (input: string) => {
    setInitialInput(input)
    setShowBoard(true)
  }

  const handleBackToChat = () => {
    setShowBoard(false)
    setInitialInput("")
  }

  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen bg-background">
        {!showBoard ? (
          <ChatInterface onSubmit={handleChatSubmit} />
        ) : (
          <KanbanBoard initialInput={initialInput} onBackToChat={handleBackToChat} />
        )}
      </main>
    </QueryClientProvider>
  )
}
