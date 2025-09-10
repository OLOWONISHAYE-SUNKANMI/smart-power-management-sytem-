import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Power, 
  Zap, 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  Settings,
  TrendingUp,
  Battery
} from "lucide-react";

const Dashboard = () => {
  // Mock data for demonstration
  const powerMetrics = {
    totalConsumption: 1247.5,
    peakDemand: 892.3,
    efficiency: 94.2,
    cost: 1580.75
  };

  const equipmentStatus = [
    { name: "Centrifuge Unit A", status: "active", power: 245.7 },
    { name: "Spectrometer B2", status: "active", power: 156.2 },
    { name: "Incubator C3", status: "standby", power: 45.1 },
    { name: "Fume Hood D1", status: "maintenance", power: 0 },
    { name: "Microscope E4", status: "active", power: 78.9 },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-success text-success-foreground">Active</Badge>;
      case "standby":
        return <Badge variant="secondary">Standby</Badge>;
      case "maintenance":
        return <Badge className="bg-warning text-warning-foreground">Maintenance</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Smart Power Manager</h1>
            <p className="text-muted-foreground">LASU Science Laboratory Power Management System</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Consumption</CardTitle>
              <Zap className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{powerMetrics.totalConsumption} kWh</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3 inline mr-1" />
                +12% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Peak Demand</CardTitle>
              <Activity className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{powerMetrics.peakDemand} kW</div>
              <p className="text-xs text-muted-foreground">Today's maximum</p>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Efficiency</CardTitle>
              <CheckCircle className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{powerMetrics.efficiency}%</div>
              <Progress value={powerMetrics.efficiency} className="mt-2" />
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Cost</CardTitle>
              <Battery className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₦{powerMetrics.cost.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                -5% from last month
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Equipment Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Power className="h-5 w-5" />
                Equipment Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {equipmentStatus.map((equipment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border bg-card/50">
                    <div className="flex-1">
                      <p className="font-medium">{equipment.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {equipment.power > 0 ? `${equipment.power} kW` : "Offline"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {getStatusBadge(equipment.status)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                System Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg border bg-warning/10">
                  <AlertTriangle className="h-4 w-4 text-warning mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">High Power Consumption</p>
                    <p className="text-xs text-muted-foreground">
                      Centrifuge Unit A is consuming 15% above normal levels
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg border bg-success/10">
                  <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Maintenance Complete</p>
                    <p className="text-xs text-muted-foreground">
                      Fume Hood D1 maintenance scheduled for tomorrow
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg border bg-primary/10">
                  <Activity className="h-4 w-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Optimization Available</p>
                    <p className="text-xs text-muted-foreground">
                      AI model suggests 8% efficiency improvement
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights */}
        <Card className="shadow-elevated bg-gradient-primary text-primary-foreground">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              AI-Powered Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-white/10 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Energy Optimization Recommendations</h3>
                <ul className="space-y-2 text-sm opacity-90">
                  <li>• Schedule Centrifuge Unit A during off-peak hours (11 PM - 6 AM) to reduce costs by ₦180/month</li>
                  <li>• Implement standby mode for Spectrometer B2 when not in use for 2+ hours</li>
                  <li>• Consider upgrading Incubator C3 to newer energy-efficient model</li>
                </ul>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm opacity-90">
                  Potential monthly savings: <strong>₦425</strong>
                </span>
                <Button variant="secondary" size="sm">
                  Apply Suggestions
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;