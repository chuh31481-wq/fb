import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Bot, CheckCircle, Clock, Zap, Sparkles, Activity, ChevronRight } from "lucide-react";

export default function Dashboard() {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = () => {
    if (prompt.trim() && !isProcessing) {
      setIsProcessing(true);
      setTimeout(() => setIsProcessing(false), 3000);
    }
  };

  return (
    <div className="space-y-8 p-8">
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
            <span className="text-sm font-medium text-muted-foreground">Active Agents</span>
            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Bot className="h-4 w-4 text-primary" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">12</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <ChevronRight className="h-3 w-3" />
              <span>+20% from last week</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-2 border-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Tasks Completed</span>
            <div className="h-8 w-8 rounded-lg bg-green-500/10 flex items-center justify-center">
              <CheckCircle className="h-4 w-4 text-green-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">847</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <ChevronRight className="h-3 w-3" />
              <span>+15% from last week</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-2 border-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">Avg. Execution Time</span>
            <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Clock className="h-4 w-4 text-blue-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">2.3s</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <span>Optimal performance</span>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-2 border-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">API Calls</span>
            <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
              <Zap className="h-4 w-4 text-purple-600" />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">24.5K</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <ChevronRight className="h-3 w-3" />
              <span>+32% from last week</span>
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
                placeholder="Example: Create a workflow that sends email notifications when new orders arrive in Shopify..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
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
                {isProcessing ? "Processing..." : "Create Automation"}
              </Button>
            </div>

            {isProcessing && (
              <div className="space-y-3 p-4 bg-muted/30 rounded-lg border">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Analyzing your automation goal...</span>
                  <span className="text-muted-foreground">45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card className="p-6 border-2">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Tasks</h2>
            <Button variant="ghost" size="sm">
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {[
              { title: "Automate Shopify order fulfillment", status: "completed", time: "2 hours ago" },
              { title: "Send WhatsApp notifications", status: "completed", time: "5 hours ago" },
              { title: "Generate monthly reports", status: "running", time: "Just now" },
            ].map((task, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${task.status === 'completed' ? 'bg-green-500' : 'bg-blue-500 animate-pulse'}`} />
                  <div>
                    <p className="font-medium">{task.title}</p>
                    <p className="text-sm text-muted-foreground">{task.time}</p>
                  </div>
                </div>
                <Badge variant={task.status === 'completed' ? 'default' : 'secondary'}>
                  {task.status === 'completed' ? 'Completed' : 'Running'}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
