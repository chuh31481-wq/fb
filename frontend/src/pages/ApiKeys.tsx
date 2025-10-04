import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Check, X } from "lucide-react";
import { SiShopify, SiWhatsapp, SiGoogle } from "react-icons/si";

export default function ApiKeys() {
  const [apiKeys] = useState([
    {
      id: "shopify",
      serviceName: "Shopify",
      keyValue: "shpat_1234567890abcdef",
      isConnected: true,
      icon: <SiShopify className="h-6 w-6" />,
    },
    {
      id: "whatsapp",
      serviceName: "WhatsApp Business",
      isConnected: false,
      icon: <SiWhatsapp className="h-6 w-6" />,
    },
    {
      id: "gemini",
      serviceName: "Google Gemini",
      keyValue: "AIzaSyD1234567890abcdefghijk",
      isConnected: true,
      icon: <SiGoogle className="h-6 w-6" />,
    },
  ]);

  return (
    <div className="space-y-8 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
          <p className="text-muted-foreground mt-1">
            Manage your third-party service API keys securely
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Service
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {apiKeys.map((apiKey) => (
          <Card key={apiKey.id} className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  {apiKey.icon}
                </div>
                <div>
                  <h3 className="font-semibold">{apiKey.serviceName}</h3>
                  <p className="text-sm text-muted-foreground">
                    {apiKey.isConnected ? 'Connected' : 'Not connected'}
                  </p>
                </div>
              </div>
              <Badge variant={apiKey.isConnected ? 'default' : 'secondary'} className="gap-1">
                {apiKey.isConnected ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                {apiKey.isConnected ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            {apiKey.keyValue && (
              <div className="p-3 bg-muted rounded-lg">
                <code className="text-sm">{apiKey.keyValue.substring(0, 20)}...</code>
              </div>
            )}
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                {apiKey.isConnected ? 'Update' : 'Connect'}
              </Button>
              {apiKey.isConnected && (
                <Button variant="destructive" className="flex-1">
                  Remove
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
