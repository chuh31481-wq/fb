import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, Calendar, Clock } from "lucide-react";
import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

export default function TaskHistory() {
  const [searchQuery, setSearchQuery] = useState("");

  const allTasks = [
    {
      id: "1",
      title: "Automate Shopify order fulfillment",
      status: "completed",
      createdAt: new Date(Date.now() - 3600000),
      executionTime: "2.3s",
    },
    {
      id: "2",
      title: "Send WhatsApp notifications for new leads",
      status: "running",
      createdAt: new Date(Date.now() - 300000),
    },
    {
      id: "3",
      title: "Process customer feedback from emails",
      status: "failed",
      createdAt: new Date(Date.now() - 7200000),
      executionTime: "1.8s",
    },
    {
      id: "4",
      title: "Generate weekly sales reports",
      status: "completed",
      createdAt: new Date(Date.now() - 86400000),
      executionTime: "4.1s",
    },
  ];

  const filteredTasks = allTasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Task History</h1>
        <p className="text-muted-foreground mt-1">
          View and manage all your automation tasks
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search tasks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <Card key={task.id} className="p-6 hover:border-primary/50 transition-colors cursor-pointer">
            <div className="flex items-start justify-between">
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${
                    task.status === 'completed' ? 'bg-green-500' : 
                    task.status === 'running' ? 'bg-blue-500 animate-pulse' : 
                    'bg-red-500'
                  }`} />
                  <h3 className="font-semibold">{task.title}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDistanceToNow(task.createdAt, { addSuffix: true })}
                  </div>
                  {task.executionTime && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {task.executionTime}
                    </div>
                  )}
                </div>
              </div>
              <Badge variant={
                task.status === 'completed' ? 'default' :
                task.status === 'running' ? 'secondary' :
                'destructive'
              }>
                {task.status}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
