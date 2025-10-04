import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Plus, Search, Package, Mail, Database, FileText, Calendar } from "lucide-react";

export default function ToolLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const allTools = [
    {
      id: "1",
      name: "Shopify Order Processor",
      description: "Automatically process and fulfill orders from your Shopify store with intelligent routing and inventory management.",
      isGlobal: true,
      usageCount: 245,
      icon: <Package className="h-5 w-5 text-primary" />,
    },
    {
      id: "2",
      name: "Email Campaign Manager",
      description: "Send personalized email campaigns based on customer behavior and preferences using AI-powered content generation.",
      isGlobal: false,
      usageCount: 89,
      icon: <Mail className="h-5 w-5 text-primary" />,
    },
    {
      id: "3",
      name: "Database Sync Tool",
      description: "Synchronize data across multiple databases with conflict resolution and automatic backups.",
      isGlobal: true,
      usageCount: 512,
      icon: <Database className="h-5 w-5 text-primary" />,
    },
    {
      id: "4",
      name: "Report Generator",
      description: "Generate comprehensive business reports with charts and insights from your data sources.",
      isGlobal: false,
      usageCount: 134,
      icon: <FileText className="h-5 w-5 text-primary" />,
    },
    {
      id: "5",
      name: "Meeting Scheduler",
      description: "Automatically schedule meetings based on availability and send calendar invites to participants.",
      isGlobal: true,
      usageCount: 321,
      icon: <Calendar className="h-5 w-5 text-primary" />,
    },
  ];

  const filteredTools = allTools.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === "global") return matchesSearch && tool.isGlobal;
    if (activeTab === "private") return matchesSearch && !tool.isGlobal;
    return matchesSearch;
  });

  return (
    <div className="space-y-8 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tool Library</h1>
          <p className="text-muted-foreground mt-1">
            Browse and manage automation tools for your workflows
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Tool
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search tools..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Tools</TabsTrigger>
          <TabsTrigger value="global">Global</TabsTrigger>
          <TabsTrigger value="private">Private</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredTools.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No tools found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool) => (
                <Card key={tool.id} className="p-6 space-y-4 hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      {tool.icon}
                    </div>
                    <Badge variant={tool.isGlobal ? 'default' : 'secondary'}>
                      {tool.isGlobal ? 'Global' : 'Private'}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold">{tool.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {tool.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-muted-foreground">
                      {tool.usageCount} uses
                    </span>
                    <Button variant="ghost" size="sm">Use Tool</Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
