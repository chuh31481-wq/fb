import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Bot, CheckCircle, Clock, Zap, Sparkles, Activity, ChevronRight, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

interface Task {
  id: string;
  prompt: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  result?: any;
  createdAt: string;
}

export default function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const [processingTaskId, setProcessingTaskId] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [, setLocation] = useLocation();

  const { data: tasks = [], isLoading: tasksLoading } = useQuery<Task[]>({
    queryKey: ['/api/tasks'],
    queryFn: async () => {
      const response = await fetch('/api/tasks', {
        credentials: 'include',
      });
      if (!response.ok) throw new Error('Failed to fetch tasks');
      return response.json();
    },
  });

  const createTaskMutation = useMutation({
    mutationFn: async (taskPrompt: string) => {
      const title = taskPrompt.slice(0, 100);
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ 
          title: title,
          prompt: taskPrompt,
        }),
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to create task');
      }
      return response.json();
    },
    onSuccess: async (newTask) => {
      queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
      setProcessingTaskId(newTask.id);
      
      try {
        const response = await fetch(`/api/tasks/${newTask.id}/analyze`, {
          method: 'POST',
          credentials: 'include',
        });
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to analyze task');
        }
        
        const result = await response.json();
        
        toast({
          title: "Automation Created!",
          description: `AI created a plan with ${result.plan.steps.length} steps`,
        });
        
        await queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
        setPrompt("");
      } catch (error) {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: error instanceof Error ? error.message : "Unknown error",
        });
        await queryClient.invalidateQueries({ queryKey: ['/api/tasks'] });
      } finally {
        setProcessingTaskId(null);
      }
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Failed to Create Task",
        description: error instanceof Error ? error.message : "Unknown error",
      });
      setProcessingTaskId(null);
    },
  });

  const handleSubmit = () => {
    if (prompt.trim() && !processingTaskId) {
      createTaskMutation.mutate(prompt);
    }
  };

  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const runningTasks = tasks.filter(t => t.status === 'running').length;
  const isProcessing = !!processingTaskId;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Create and manage your AI-powered automations
          </p>
        </div>
        <Badge variant="outline" className="gap-2">
          <Activity className="h-3 w-3 animate-pulse text-green-500" />
          All Systems Operational
        </Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 space-y-2 border-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Total Tasks</span>
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">{tasks.length}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>All time</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-2 border-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Completed</span>
            <div className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center">
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">{completedTasks}</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <CheckCircle className="h-3 w-3" />
              <span>Successfully executed</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-2 border-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Running</span>
            <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Clock className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">{runningTasks}</p>
            <div className="flex items-center gap-1 text-xs text-blue-600">
              {runningTasks > 0 && <Activity className="h-3 w-3 animate-pulse" />}
              <span>{runningTasks > 0 ? 'In progress' : 'No active tasks'}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-2 border-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">AI Engine</span>
            <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Zap className="h-4 w-4 text-purple-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold">Gemini 2.5</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <CheckCircle className="h-3 w-3" />
              <span>6 API keys active</span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-8 border-2">
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <h2 className="text-xl font-semibold">Create New Automation</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Describe your automation goal in natural language, and our AI will create it for you.
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Textarea
                placeholder="Example: Create a script to send email notifications when new orders arrive..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    handleSubmit();
                  }
                }}
                className="min-h-[120px] resize-none text-base"
                disabled={isProcessing}
              />
              <div className="absolute bottom-3 right-3 text-xs text-muted-foreground">
                {prompt.length} characters
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="text-xs text-muted-foreground">
                Press <kbd className="px-2 py-0.5 rounded bg-muted">Ctrl</kbd> + <kbd className="px-2 py-0.5 rounded bg-muted">Enter</kbd> to submit
              </div>
              <Button
                onClick={handleSubmit}
                disabled={!prompt.trim() || isProcessing}
                className="gap-2"
                size="lg"
              >
                <Sparkles className="h-4 w-4" />
                {isProcessing ? "Creating..." : "Create Automation"}
              </Button>
            </div>

            {isProcessing && (
              <div className="space-y-3 p-4 bg-muted/30 rounded-lg border">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">AI is analyzing your automation goal...</span>
                  <Activity className="h-4 w-4 animate-spin" />
                </div>
                <Progress value={undefined} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  This may take a few moments. The AI will create a detailed execution plan.
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card className="p-6 border-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Tasks</h2>
            <Button variant="ghost" size="sm" onClick={() => setLocation('/history')}>
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          {tasksLoading ? (
            <div className="flex items-center justify-center p-8 text-muted-foreground">
              <Activity className="h-4 w-4 animate-spin mr-2" />
              Loading tasks...
            </div>
          ) : tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
              <Bot className="h-12 w-12 mb-4 opacity-50" />
              <p className="font-medium">No tasks yet</p>
              <p className="text-sm">Create your first automation to get started</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.slice(0, 5).map((task) => (
                <div 
                  key={task.id} 
                  className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => setLocation('/history')}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className={`h-2 w-2 rounded-full flex-shrink-0 ${
                      task.status === 'completed' ? 'bg-green-500' : 
                      task.status === 'running' ? 'bg-blue-500 animate-pulse' :
                      task.status === 'failed' ? 'bg-red-500' :
                      'bg-yellow-500'
                    }`} />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium truncate">{task.prompt}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(task.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <Badge 
                    variant={
                      task.status === 'completed' ? 'default' : 
                      task.status === 'running' ? 'secondary' :
                      task.status === 'failed' ? 'destructive' :
                      'outline'
                    }
                    className="ml-4 flex-shrink-0"
                  >
                    {task.status === 'completed' && <CheckCircle className="h-3 w-3 mr-1" />}
                    {task.status === 'running' && <Activity className="h-3 w-3 mr-1 animate-spin" />}
                    {task.status === 'failed' && <AlertCircle className="h-3 w-3 mr-1" />}
                    {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
