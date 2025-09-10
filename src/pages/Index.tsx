import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Power, Zap, Activity, Shield, TrendingUp } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Navigation */}
      <nav className="border-b bg-card/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Power className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Smart Power Manager</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="outline">Sign In</Button>
              </Link>
              <Link to="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="h-4 w-4" />
              AI-Powered Energy Management
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Intelligent Power Management for{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Science Laboratories
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Advanced AI system designed specifically for LASU science laboratories to optimize energy consumption, 
              reduce costs, and improve operational efficiency.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="min-w-[200px]">
                <Activity className="mr-2 h-5 w-5" />
                View Dashboard
              </Button>
            </Link>
            <Link to="/signup">
              <Button variant="outline" size="lg" className="min-w-[200px]">
                <Shield className="mr-2 h-5 w-5" />
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Powerful Features for Laboratory Management
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed to monitor, analyze, and optimize power consumption in scientific environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="shadow-card hover:shadow-elevated transition-shadow">
              <CardHeader>
                <div className="p-3 bg-gradient-primary rounded-lg w-fit mb-4">
                  <Activity className="h-6 w-6 text-primary-foreground" />
                </div>
                <CardTitle>Real-time Monitoring</CardTitle>
                <CardDescription>
                  Monitor power consumption of all laboratory equipment in real-time with detailed analytics and alerts.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-card hover:shadow-elevated transition-shadow">
              <CardHeader>
                <div className="p-3 bg-gradient-accent rounded-lg w-fit mb-4">
                  <TrendingUp className="h-6 w-6 text-accent-foreground" />
                </div>
                <CardTitle>AI Optimization</CardTitle>
                <CardDescription>
                  Advanced machine learning algorithms provide intelligent recommendations to reduce energy waste and costs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-card hover:shadow-elevated transition-shadow">
              <CardHeader>
                <div className="p-3 bg-primary/20 rounded-lg w-fit mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Equipment Safety</CardTitle>
                <CardDescription>
                  Automated safety protocols and maintenance alerts ensure equipment operates within safe parameters.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="shadow-elevated bg-gradient-primary text-primary-foreground p-8 md:p-12">
            <CardHeader>
              <CardTitle className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Optimize Your Laboratory?
              </CardTitle>
              <CardDescription className="text-xl text-primary-foreground/80 mb-8">
                Join LASU researchers who have already reduced their energy costs by up to 30% using our AI-powered system.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup">
                <Button variant="secondary" size="lg" className="min-w-[200px]">
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="min-w-[200px] border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                  View Demo
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card/50 backdrop-blur-sm py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2 bg-gradient-primary rounded-lg">
              <Power className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Smart Power Manager</span>
          </div>
          <p className="text-muted-foreground mb-4">
            Developed for Lagos State University Science Laboratories
          </p>
          <p className="text-sm text-muted-foreground">
            © 2024 Smart Power Manager. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
