import type { KanbanCard } from "@/types/kanban"

// Mock function to process user input and generate initial cards
export const generateInitialBoard = async (userInput: string): Promise<KanbanCard[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000))

  // Generate cards based on input keywords
  const cards: KanbanCard[] = []
  const now = new Date().toISOString()

  // Always include core policy engine card
  cards.push({
    id: "policy-engine-spec",
    title: "Core Component: Behavior Policy Engine",
    description: "The engine must evaluate agent actions in context and apply policies dynamically.",
    status: "research",
    order: 1,
    tags: ["architecture", "policy", "engine"],
    createdAt: now,
    updatedAt: now,
  })

  // Add cards based on input content
  if (userInput.toLowerCase().includes("rule") || userInput.toLowerCase().includes("policy")) {
    cards.push({
      id: "rule-parser",
      title: "Natural Language Rule Parser",
      description: "Parse and validate natural language rules into executable policies.",
      status: "ideas",
      order: 2,
      tags: ["nlp", "parsing", "validation"],
      createdAt: now,
      updatedAt: now,
    })
  }

  if (userInput.toLowerCase().includes("agent") || userInput.toLowerCase().includes("ai")) {
    cards.push({
      id: "agent-interface",
      title: "Agent Communication Interface",
      description: "Define how agents receive and acknowledge policy updates.",
      status: "design",
      order: 3,
      tags: ["interface", "communication", "api"],
      createdAt: now,
      updatedAt: now,
    })
  }

  if (userInput.toLowerCase().includes("monitor") || userInput.toLowerCase().includes("track")) {
    cards.push({
      id: "monitoring-dashboard",
      title: "Policy Compliance Monitoring",
      description: "Real-time monitoring of agent behavior against defined policies.",
      status: "ideas",
      order: 4,
      tags: ["monitoring", "compliance", "dashboard"],
      createdAt: now,
      updatedAt: now,
    })
  }

  // Always add a testing card
  cards.push({
    id: "policy-testing",
    title: "Policy Testing Framework",
    description: "Automated testing suite for validating policy effectiveness.",
    status: "build",
    order: 5,
    tags: ["testing", "automation", "validation"],
    createdAt: now,
    updatedAt: now,
  })

  return cards
}

// Mock API functions for card operations
export const updateCardStatus = async (cardId: string, newStatus: string): Promise<KanbanCard> => {
  await new Promise((resolve) => setTimeout(resolve, 300))

  // In a real app, this would update the backend
  const updatedCard: KanbanCard = {
    id: cardId,
    title: "Updated Card",
    description: "Card description",
    status: newStatus as any,
    order: 1,
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  return updatedCard
}

export const createCard = async (cardData: Partial<KanbanCard>): Promise<KanbanCard> => {
  await new Promise((resolve) => setTimeout(resolve, 500))

  const newCard: KanbanCard = {
    id: `card-${Date.now()}`,
    title: cardData.title || "New Card",
    description: cardData.description || "",
    status: cardData.status || "ideas",
    order: cardData.order || 1,
    tags: cardData.tags || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  return newCard
}

export const updateCard = async (cardId: string, updates: Partial<KanbanCard>): Promise<KanbanCard> => {
  await new Promise((resolve) => setTimeout(resolve, 300))

  // Mock updated card - in real app, this would merge with existing data
  const updatedCard: KanbanCard = {
    id: cardId,
    title: updates.title || "Updated Card",
    description: updates.description || "",
    status: updates.status || "ideas",
    order: updates.order || 1,
    tags: updates.tags || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  return updatedCard
}

export const deleteCard = async (cardId: string): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 300))
  // In a real app, this would delete from backend
  console.log(`Deleted card: ${cardId}`)
}
