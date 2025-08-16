export interface KanbanCard {
  id: string
  title: string
  description: string
  status: "ideas" | "research" | "design" | "build" | "test" | "done" | "blocked"
  order: number
  tags: string[]
  createdAt: string
  updatedAt: string
  completedAt?: string
}

export interface KanbanStatus {
  id: string
  label: string
  color: string
}

export const STATUSES: KanbanStatus[] = [
  { id: "ideas", label: "Ideas", color: "bg-blue-100 border-blue-300 dark:bg-blue-900/20 dark:border-blue-700" },
  {
    id: "research",
    label: "Research",
    color: "bg-purple-100 border-purple-300 dark:bg-purple-900/20 dark:border-purple-700",
  },
  { id: "design", label: "Design", color: "bg-pink-100 border-pink-300 dark:bg-pink-900/20 dark:border-pink-700" },
  {
    id: "build",
    label: "Build",
    color: "bg-orange-100 border-orange-300 dark:bg-orange-900/20 dark:border-orange-700",
  },
  { id: "test", label: "Test", color: "bg-yellow-100 border-yellow-300 dark:bg-yellow-900/20 dark:border-yellow-700" },
  { id: "done", label: "Done", color: "bg-green-100 border-green-300 dark:bg-green-900/20 dark:border-green-700" },
  { id: "blocked", label: "Blocked", color: "bg-red-100 border-red-300 dark:bg-red-900/20 dark:border-red-700" },
]
