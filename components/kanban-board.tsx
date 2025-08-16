"use client"

import { useEffect, useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { useGenerateBoard, useCards, useUpdateCardStatus, queryKeys } from "@/hooks/use-kanban-data"
import { KanbanColumn } from "@/components/kanban-column"
import { KanbanCard } from "@/components/kanban-card"
import { STATUSES } from "@/types/kanban"
import type { KanbanCard as KanbanCardType } from "@/types/kanban"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Loader2, BarChart3, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

interface KanbanBoardProps {
  initialInput: string
  onBackToChat: () => void
}

export function KanbanBoard({ initialInput, onBackToChat }: KanbanBoardProps) {
  const queryClient = useQueryClient()
  const generateBoard = useGenerateBoard()
  const { data: cards = [], isLoading } = useCards()
  const updateCardStatus = useUpdateCardStatus()

  const [activeCard, setActiveCard] = useState<KanbanCardType | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  )

  useEffect(() => {
    const initializeBoard = async () => {
      try {
        const initialCards = await generateBoard.mutateAsync(initialInput)
        queryClient.setQueryData(queryKeys.cards, initialCards)
      } catch (error) {
        console.error("Failed to generate board:", error)
      }
    }

    initializeBoard()
  }, [initialInput, generateBoard, queryClient])

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const card = cards.find((c) => c.id === active.id)
    setActiveCard(card || null)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveCard(null)

    if (!over) return

    const cardId = active.id as string
    const newStatus = over.id as string
    const card = cards.find((c) => c.id === cardId)

    if (card && card.status !== newStatus) {
      updateCardStatus.mutate({ cardId, status: newStatus })
    }
  }

  const filteredCards = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      card.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  // if (generateBoard.isPending || isLoading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/20">
  //       <div className="text-center space-y-6 animate-in fade-in-0 zoom-in-95 duration-1000">
  //         <div className="relative">
  //           <Loader2 className="h-16 w-16 animate-spin mx-auto text-primary" />
  //           <div className="absolute inset-0 h-16 w-16 mx-auto border-4 border-primary/20 rounded-full animate-ping" />
  //         </div>
  //         <div className="space-y-3">
  //           <h2 className="text-3xl font-bold">Generating Your Kanban Board</h2>
  //           <p className="text-muted-foreground text-lg max-w-md mx-auto">
  //             Analyzing your input and creating intelligent policy cards...
  //           </p>
  //           <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
  //             <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
  //             <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100" />
  //             <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200" />
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   )
  // }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/10">
        {/* Header */}
        <div className="border-b bg-card/95 backdrop-blur-sm shadow-sm">
          <div className="container mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onBackToChat}
                  className="flex items-center space-x-2 hover:bg-muted/50 transition-colors duration-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Chat</span>
                </Button>
                <div className="space-y-1">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                    AI Agent Policy Board
                  </h1>
                  <p className="text-sm text-muted-foreground">Drag cards between columns to manage policy lifecycle</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search policies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64 bg-background/50"
                  />
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground bg-muted/30 px-3 py-2 rounded-lg">
                  <BarChart3 className="h-4 w-4" />
                  <span>{filteredCards.length} policies</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Board */}
        <div className="container mx-auto p-6">
          <div className="flex gap-6 overflow-x-auto overflow-y-visible pb-6">
            {STATUSES.map((status, index) => (
              <div
                key={status.id}
                className="animate-in fade-in-0 slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <KanbanColumn status={status} cards={filteredCards.filter((card) => card.status === status.id)} />
              </div>
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeCard ? (
            <div className="rotate-2 scale-105 opacity-95 shadow-2xl">
              <KanbanCard card={activeCard} isDragging />
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  )
}
