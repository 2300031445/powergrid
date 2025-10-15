import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bell, AlertTriangle, AlertCircle, Info, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface Alert {
  id: string;
  severity: "critical" | "warning" | "info";
  title: string;
  message: string;
  recommendation: string;
  timestamp: string;
}

interface RiskAlertsProps {
  delayProbability: number;
  costEscalation: number;
}

export const RiskAlerts = ({ delayProbability, costEscalation }: RiskAlertsProps) => {
  const [alerts, setAlerts] = useState<Alert[]>([
    ...(delayProbability > 70 ? [{
      id: "1",
      severity: "critical" as const,
      title: "High Delay Risk Detected",
      message: `Project delay probability is ${delayProbability}% - significantly above acceptable threshold (30%)`,
      recommendation: "Immediate review of vendor performance and resource allocation required. Consider expediting regulatory approvals.",
      timestamp: new Date().toLocaleString()
    }] : []),
    ...(costEscalation > 20 ? [{
      id: "2",
      severity: "warning" as const,
      title: "Cost Escalation Alert",
      message: `Predicted cost overrun of ${costEscalation}% detected`,
      recommendation: "Review material procurement strategy. Consider bulk purchasing or alternative suppliers to lock in current prices.",
      timestamp: new Date().toLocaleString()
    }] : []),
    {
      id: "3",
      severity: "info" as const,
      title: "Weather Advisory - Monsoon Season Approaching",
      message: "Regional weather patterns indicate increased rainfall in next 14 days",
      recommendation: "Schedule weather-sensitive outdoor work before onset of monsoon. Ensure adequate drainage at construction sites.",
      timestamp: new Date().toLocaleString()
    }
  ]);

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  const dismissAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const getSeverityIcon = (severity: string) => {
    switch(severity) {
      case "critical": return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case "warning": return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case "info": return <Info className="h-5 w-5 text-blue-600" />;
      default: return null;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch(severity) {
      case "critical": return "border-red-500/20 bg-red-500/5";
      case "warning": return "border-yellow-500/20 bg-yellow-500/5";
      case "info": return "border-blue-500/20 bg-blue-500/5";
      default: return "";
    }
  };

  return (
    <Card className="border-orange-500/20 bg-orange-500/5">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-orange-600" />
              Automated Risk Alerts & Notifications
            </CardTitle>
            <CardDescription>
              Proactive early-warning system for high-risk scenarios
            </CardDescription>
          </div>
          {alerts.length > 0 && (
            <Badge variant="destructive" className="text-xs">
              {alerts.length} Active
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 rounded-lg p-3 space-y-3">
          <div className="text-sm font-semibold">Notification Preferences</div>
          <div className="flex items-center justify-between">
            <Label htmlFor="email-notif" className="text-xs">Email Notifications</Label>
            <Switch
              id="email-notif"
              checked={emailNotifications}
              onCheckedChange={setEmailNotifications}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="sms-notif" className="text-xs">SMS/WhatsApp Alerts</Label>
            <Switch
              id="sms-notif"
              checked={smsNotifications}
              onCheckedChange={setSmsNotifications}
            />
          </div>
        </div>

        <div className="space-y-3">
          {alerts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="h-12 w-12 mx-auto mb-3 opacity-20" />
              <p className="text-sm">No active alerts at this time</p>
            </div>
          ) : (
            alerts.map(alert => (
              <div
                key={alert.id}
                className={`border rounded-lg p-4 ${getSeverityColor(alert.severity)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start gap-3">
                    {getSeverityIcon(alert.severity)}
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1">{alert.title}</h4>
                      <p className="text-xs text-muted-foreground">{alert.message}</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => dismissAlert(alert.id)}
                    className="h-6 w-6 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="bg-card/50 rounded p-3 mt-3 ml-8">
                  <div className="text-xs font-semibold mb-1">💡 Recommended Action:</div>
                  <div className="text-xs text-muted-foreground">{alert.recommendation}</div>
                </div>
                
                <div className="text-xs text-muted-foreground mt-2 ml-8">
                  Triggered: {alert.timestamp}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 text-xs">
          <div className="font-semibold mb-2">🔔 Alert Thresholds:</div>
          <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
            <li><strong>Critical:</strong> Delay probability &gt; 70% or cost escalation &gt; 30%</li>
            <li><strong>Warning:</strong> Delay probability 40-70% or cost escalation 15-30%</li>
            <li><strong>Info:</strong> Weather advisories, regulatory updates, vendor notifications</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
