"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Bot, Sparkles, Zap, Target, Brain } from "lucide-react"

interface ChatInterfaceProps {
  onSubmit: (input: string) => void
}

interface FormData {
  input: string
}

export function ChatInterface({ onSubmit }: ChatInterfaceProps) {
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>()

  const onFormSubmit = async (data: FormData) => {
    if (!data.input.trim()) return

    setIsLoading(true)
    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 1000))
    onSubmit(data.input)
    reset()
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="w-full max-w-2xl space-y-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 shadow-lg">
              <Bot className="h-10 w-10 text-primary animate-pulse" />
            </div>
            <div className="flex space-x-1">
              <Sparkles className="h-6 w-6 text-primary animate-bounce delay-0" />
              <Sparkles className="h-4 w-4 text-primary/70 animate-bounce delay-100" />
              <Sparkles className="h-5 w-5 text-primary/50 animate-bounce delay-200" />
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              AI Agent Control Board
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg mx-auto leading-relaxed">
              Transform your ideas into actionable agent policies with intelligent workflow management
            </p>
          </div>
        </div>

        {/* Chat Form */}
        <div className="animate-in fade-in-0 slide-in-from-bottom-6 duration-1000 delay-300">
          <Card className="shadow-2xl border-2 border-border/50 backdrop-blur-sm bg-card/95 hover:shadow-3xl transition-all duration-500 hover:border-primary/20">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
                <div className="space-y-3">
                  <Textarea
                    {...register("input", {
                      required: "Please describe your AI agent rule or policy",
                      minLength: { value: 10, message: "Please provide more detail (at least 10 characters)" },
                    })}
                    placeholder="Describe your AI agent rule or policy... 

For example: 'Create rules for an AI customer service agent that should escalate complex technical issues to human agents, maintain a friendly tone, and never make promises about refunds without manager approval.'"
                    className="min-h-[140px] resize-none text-base leading-relaxed border-2 focus:border-primary/50 transition-all duration-300 bg-background/50"
                    disabled={isLoading}
                  />
                  {errors.input && (
                    <p className="text-sm text-destructive animate-in fade-in-0 slide-in-from-left-2 duration-300">
                      {errors.input.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-lg py-7 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Processing your request...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-3">
                      <Sparkles className="h-5 w-5 animate-pulse" />
                      <span>Generate Kanban Board</span>
                      <Zap className="h-5 w-5" />
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in-0 slide-in-from-bottom-8 duration-1000 delay-600">
          <div className="text-center space-y-4 group">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/20 dark:to-blue-800/10 flex items-center justify-center mx-auto border border-blue-200/50 dark:border-blue-700/50 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <Brain className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="font-semibold text-lg">Natural Language</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Describe policies in plain English and watch them transform into structured workflows
            </p>
          </div>
          <div className="text-center space-y-4 group">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900/20 dark:to-green-800/10 flex items-center justify-center mx-auto border border-green-200/50 dark:border-green-700/50 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <Target className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="font-semibold text-lg">Visual Management</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Drag and drop policy cards through development stages with intuitive controls
            </p>
          </div>
          <div className="text-center space-y-4 group">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-900/20 dark:to-purple-800/10 flex items-center justify-center mx-auto border border-purple-200/50 dark:border-purple-700/50 group-hover:scale-110 transition-transform duration-300 shadow-lg">
              <Zap className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="font-semibold text-lg">Real-time Control</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Instant agent behavior updates with live policy deployment and monitoring
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
