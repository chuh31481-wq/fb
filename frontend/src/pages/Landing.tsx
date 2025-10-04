import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Sparkles, Shield, Zap, ArrowRight, CheckCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation('/');
    }
  }, [isAuthenticated, setLocation]);

  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Manus-X
            </span>
          </div>
          <Button onClick={handleLogin} size="sm" className="gap-2">
            <Bot className="h-4 w-4" />
            Sign in with Replit
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4">
        <section className="py-20 md:py-32">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <Badge variant="secondary" className="mx-auto">
              <Sparkles className="h-3 w-3 mr-1" />
              Powered by Google Gemini AI
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Automate Your Business
              <br />
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                with AI Agents
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transform complex workflows into intelligent automations. Let AI agents handle your tasks
              while you focus on what matters most.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button onClick={handleLogin} size="lg" className="gap-2 text-base">
                Get Started Free
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="gap-2 text-base">
                View Demo
                <Sparkles className="h-5 w-5" />
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto">
              <div className="flex flex-col items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium">No coding required</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium">Deploy in minutes</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium">Enterprise secure</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="p-8 space-y-4 border-2 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Bot className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">AI-Powered Agents</h3>
              <p className="text-muted-foreground leading-relaxed">
                Intelligent agents analyze your goals and create automated workflows in real-time.
              </p>
            </Card>

            <Card className="p-8 space-y-4 border-2 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Secure & Scalable</h3>
              <p className="text-muted-foreground leading-relaxed">
                Enterprise-grade security with complete data isolation and encrypted storage.
              </p>
            </Card>

            <Card className="p-8 space-y-4 border-2 hover:border-primary/50 transition-colors">
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold">Real-Time Monitoring</h3>
              <p className="text-muted-foreground leading-relaxed">
                Track every step of your automations with detailed logs and live progress updates.
              </p>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          © 2025 Manus-X. Built with AI for the future.
        </div>
      </footer>
    </div>
  );
}
