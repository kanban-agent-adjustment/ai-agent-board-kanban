import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import type { KanbanCard } from "@/types/kanban"
import { generateInitialBoard, updateCardStatus, createCard, updateCard } from "@/lib/api"

export const queryKeys = {
  cards: ["cards"] as const,
  cardsByStatus: (status: string) => ["cards", "status", status] as const,
}

export const useGenerateBoard = () => {
  return useMutation({
    mutationFn: generateInitialBoard,
  })
}

export const useCards = () => {
  return useQuery({
    queryKey: queryKeys.cards,
    queryFn: () => [] as KanbanCard[], // Will be populated by generateBoard
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export const useUpdateCardStatus = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ cardId, status }: { cardId: string; status: string }) => updateCardStatus(cardId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cards })
    },
    onMutate: async ({ cardId, status }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cards })
      const previousCards = queryClient.getQueryData(queryKeys.cards)

      queryClient.setQueryData(
        queryKeys.cards,
        (old: KanbanCard[]) =>
          old?.map((card) =>
            card.id === cardId ? { ...card, status: status as any, updatedAt: new Date().toISOString() } : card,
          ) || [],
      )

      return { previousCards }
    },
    onError: (err, variables, context) => {
      if (context?.previousCards) {
        queryClient.setQueryData(queryKeys.cards, context.previousCards)
      }
      console.error("Failed to update card status:", err)
    },
  })
}

export const useCreateCard = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createCard,
    onSuccess: (newCard) => {
      queryClient.setQueryData(queryKeys.cards, (old: KanbanCard[]) => [...(old || []), newCard])
    },
  })
}

export const useUpdateCard = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ cardId, updates }: { cardId: string; updates: Partial<KanbanCard> }) => updateCard(cardId, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cards })
    },
  })
}
