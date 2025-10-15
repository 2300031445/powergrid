import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, IndianRupee, Clock, Shield } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ROICalculatorProps {
  delayProbability: number;
  costEscalation: number;
  baselineCost: number;
  baselineTimeline: number;
}

export const ROICalculator = ({ delayProbability, costEscalation, baselineCost, baselineTimeline }: ROICalculatorProps) => {
  // Calculate potential savings from early intervention
  const potentialDelayCost = baselineCost * (delayProbability / 100) * 0.15; // 15% cost per delay
  const potentialEscalationCost = baselineCost * (costEscalation / 100);
  const totalRiskExposure = potentialDelayCost + potentialEscalationCost;
  
  // Early mitigation can save 60-70% of potential losses
  const mitigationSavings = totalRiskExposure * 0.65;
  
  // Time savings from predictive analytics (days)
  const timeSavings = (delayProbability / 100) * baselineTimeline * 0.4; // 40% time recovery
  
  // ROI from using AI (cost of AI system vs savings)
  const aiSystemCost = 5; // 5 Cr INR for AI implementation
  const roi = ((mitigationSavings - aiSystemCost) / aiSystemCost) * 100;

  return (
    <Card className="border-green-500/20 bg-green-500/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-green-600" />
          Cost-Benefit & ROI Analysis
        </CardTitle>
        <CardDescription>
          Quantifiable impact of AI-driven early intervention
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-red-600" />
              <div className="text-xs font-semibold text-muted-foreground">Total Risk Exposure</div>
            </div>
            <div className="text-2xl font-bold text-red-700 flex items-center gap-1">
              <IndianRupee className="h-5 w-5" />
              {totalRiskExposure.toFixed(1)} Cr
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Without predictive intervention
            </div>
          </div>

          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <div className="text-xs font-semibold text-muted-foreground">Potential Savings</div>
            </div>
            <div className="text-2xl font-bold text-green-700 flex items-center gap-1">
              <IndianRupee className="h-5 w-5" />
              {mitigationSavings.toFixed(1)} Cr
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Through early risk mitigation
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Risk Mitigation Effectiveness</span>
              <span className="text-sm font-bold text-green-600">65%</span>
            </div>
            <Progress value={65} className="h-2" />
          </div>

          <div className="bg-muted/50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">AI System Implementation Cost</div>
              <div className="font-semibold flex items-center gap-1">
                <IndianRupee className="h-4 w-4" />
                {aiSystemCost} Cr
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="text-sm text-muted-foreground">Expected Time Savings</div>
              <div className="font-semibold flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {timeSavings.toFixed(0)} days
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t">
              <div className="text-sm font-semibold">Return on Investment (ROI)</div>
              <div className="text-xl font-bold text-green-600">
                {roi.toFixed(0)}%
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
          <div className="text-sm font-semibold mb-2">💰 Financial Impact Summary</div>
          <div className="text-xs text-muted-foreground space-y-1">
            <p>• By investing ₹{aiSystemCost} Cr in predictive analytics, POWERGRID can potentially save ₹{mitigationSavings.toFixed(1)} Cr on this project alone.</p>
            <p>• Early intervention reduces delay probability by 40%, saving approximately {timeSavings.toFixed(0)} days in project timeline.</p>
            <p>• Across {Math.floor(baselineCost / 50)} similar projects annually, estimated savings exceed ₹{(mitigationSavings * Math.floor(baselineCost / 50)).toFixed(0)} Cr.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
