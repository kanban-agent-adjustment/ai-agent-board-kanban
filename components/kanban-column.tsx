"use client"

import { useState } from "react"
import { useDroppable } from "@dnd-kit/core"
import type { KanbanCard as KanbanCardType, KanbanStatus } from "@/types/kanban"
import { KanbanCard } from "@/components/kanban-card"
import { AddCardForm } from "@/components/add-card-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Sparkles } from "lucide-react"

interface KanbanColumnProps {
  status: KanbanStatus
  cards: KanbanCardType[]
}

export function KanbanColumn({ status, cards }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: status.id,
  })

  const [showAddForm, setShowAddForm] = useState(false)

  return (
    <div className="flex-shrink-0 w-80">
      <Card
        className={`h-full ${status.color} border-2 transition-all duration-300 hover:shadow-lg ${
          isOver ? "ring-2 ring-primary ring-offset-2 scale-[1.02] shadow-xl" : ""
        }`}
      >
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center justify-between text-lg">
            <span className="font-semibold">{status.label}</span>
            <div className="flex items-center space-x-2">
              <Badge
                variant="secondary"
                className="ml-2 bg-background/50 hover:bg-background/70 transition-colors duration-200"
              >
                {cards.length}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddForm(true)}
                className="h-7 w-7 p-0 hover:bg-primary/10 hover:scale-110 transition-all duration-200 group"
              >
                <Plus className="h-4 w-4 group-hover:rotate-90 transition-transform duration-200" />
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent ref={setNodeRef} className="space-y-4 min-h-[300px] pb-6">
          {showAddForm && (
            <div className="animate-in fade-in-0 slide-in-from-top-2 duration-300">
              <AddCardForm
                status={status.id}
                onCancel={() => setShowAddForm(false)}
                onSuccess={() => setShowAddForm(false)}
              />
            </div>
          )}

          {cards.length === 0 && !showAddForm ? (
            <div className="text-center py-12 text-muted-foreground">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-full bg-muted/30 flex items-center justify-center mx-auto">
                  <Sparkles className="h-6 w-6 opacity-50" />
                </div>
                <p className="text-sm">No policies in {status.label.toLowerCase()}</p>
                {isOver && (
                  <div className="mt-6 p-6 border-2 border-dashed border-primary/50 rounded-xl bg-primary/5 animate-in fade-in-0 scale-in-95 duration-200">
                    <p className="text-sm text-primary font-medium">Drop policy here</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              {cards
                .sort((a, b) => a.order - b.order)
                .map((card, index) => (
                  <div
                    key={card.id}
                    className="animate-in fade-in-0 slide-in-from-left-2 duration-300"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <KanbanCard card={card} />
                  </div>
                ))}
              {isOver && (
                <div className="p-4 border-2 border-dashed border-primary/50 rounded-xl bg-primary/5 animate-in fade-in-0 scale-in-95 duration-200">
                  <p className="text-sm text-primary text-center font-medium">Drop here</p>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
