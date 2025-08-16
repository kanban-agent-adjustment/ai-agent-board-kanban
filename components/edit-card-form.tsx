"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { useUpdateCard } from "@/hooks/use-kanban-data"
import type { KanbanCard } from "@/types/kanban"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { X, Save, Loader2, Edit } from "lucide-react"

interface EditCardFormProps {
  card: KanbanCard
  onCancel: () => void
  onSuccess: () => void
}

interface FormData {
  title: string
  description: string
  tags: string
}

export function EditCardForm({ card, onCancel, onSuccess }: EditCardFormProps) {
  const updateCard = useUpdateCard()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<FormData>({
    defaultValues: {
      title: card.title,
      description: card.description,
      tags: card.tags.join(", "),
    },
  })

  const tagsValue = watch("tags", "")
  const parsedTags = tagsValue
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      await updateCard.mutateAsync({
        cardId: card.id,
        updates: {
          title: data.title,
          description: data.description,
          tags: parsedTags,
        },
      })
      onSuccess()
    } catch (error) {
      console.error("Failed to update card:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="border-2 border-primary/40 bg-gradient-to-br from-primary/5 to-primary/10 shadow-lg">
      <CardContent className="p-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Edit className="h-4 w-4 text-primary" />
              <h4 className="text-sm font-semibold text-primary">Edit Policy</h4>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onCancel}
              className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive transition-colors duration-200"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-2">
            <Input
              {...register("title", { required: "Title is required" })}
              placeholder="Policy title..."
              className="text-sm bg-background/70 border-primary/20 focus:border-primary/50 transition-all duration-200"
              autoFocus
            />
            {errors.title && (
              <p className="text-xs text-destructive animate-in fade-in-0 slide-in-from-left-2 duration-200">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Textarea
              {...register("description", { required: "Description is required" })}
              placeholder="Describe the policy or rule..."
              className="text-sm min-h-[70px] resize-none bg-background/70 border-primary/20 focus:border-primary/50 transition-all duration-200"
            />
            {errors.description && (
              <p className="text-xs text-destructive animate-in fade-in-0 slide-in-from-left-2 duration-200">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Input
              {...register("tags")}
              placeholder="Tags (comma-separated)..."
              className="text-sm bg-background/70 border-primary/20 focus:border-primary/50 transition-all duration-200"
            />
            {parsedTags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {parsedTags.map((tag, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-xs bg-background/50 animate-in fade-in-0 scale-in-95 duration-200"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex space-x-2 pt-3">
            <Button
              type="submit"
              size="sm"
              disabled={isSubmitting}
              className="flex-1 bg-primary hover:bg-primary/90 shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-3 w-3 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-3 w-3 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onCancel}
              className="hover:bg-muted/50 transition-colors duration-200 bg-transparent"
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
