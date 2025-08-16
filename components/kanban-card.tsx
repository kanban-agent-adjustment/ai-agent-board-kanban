"use client"

import { useState } from "react"
import { useDraggable } from "@dnd-kit/core"
import type { KanbanCard as KanbanCardType } from "@/types/kanban"
import { EditCardForm } from "@/components/edit-card-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Clock, Tag, GripVertical, MoreHorizontal, Edit, Trash2, Sparkles } from "lucide-react"

interface KanbanCardProps {
  card: KanbanCardType
  isDragging?: boolean
}

export function KanbanCard({ card, isDragging = false }: KanbanCardProps) {
  const [isEditing, setIsEditing] = useState(false)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging: isBeingDragged,
  } = useDraggable({
    id: card.id,
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })
  }

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined

  if (isEditing) {
    return (
      <div className="animate-in fade-in-0 scale-in-95 duration-200">
        <EditCardForm card={card} onCancel={() => setIsEditing(false)} onSuccess={() => setIsEditing(false)} />
      </div>
    )
  }

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`hover:shadow-lg z-50 transition-all duration-300 bg-card border group hover:border-primary/20 ${
        isBeingDragged || isDragging ? "opacity-60 shadow-2xl scale-105 rotate-2" : "hover:scale-[1.02]"
      }`}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium leading-tight flex items-start justify-between">
          <span className="flex-1 pr-2">{card.title}</span>
          <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-muted/50">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32 animate-in fade-in-0 slide-in-from-top-2 duration-200">
                <DropdownMenuItem onClick={() => setIsEditing(true)} className="cursor-pointer">
                  <Edit className="h-3 w-3 mr-2" />
                  Edit
                </DropdownMenuItem>
                <DropdownMenuItem className="text-destructive cursor-pointer">
                  <Trash2 className="h-3 w-3 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <div {...listeners} {...attributes} className="cursor-grab active:cursor-grabbing">
              <GripVertical className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors duration-200" />
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-xs text-muted-foreground leading-relaxed">{card.description}</p>

        {card.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {card.tags.map((tag, index) => (
              <Badge
                key={tag}
                variant="outline"
                className="text-xs px-2 py-1 h-auto bg-background/50 hover:bg-background/70 transition-colors duration-200 animate-in fade-in-0 slide-in-from-left-1"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Tag className="h-2.5 w-2.5 mr-1" />
                {tag}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/50">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3" />
            <span>{formatDate(card.createdAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Sparkles className="h-3 w-3 opacity-50" />
            <span>#{card.id.split("-").pop()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
