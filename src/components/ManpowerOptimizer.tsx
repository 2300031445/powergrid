import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface ManpowerOptimizerProps {
  delayProbability: number;
}

export const ManpowerOptimizer = ({ delayProbability }: ManpowerOptimizerProps) => {
  // Simulated manpower data
  const manpowerData = [
    { skill: "Engineers", current: 45, optimal: 55, shortage: 10 },
    { skill: "Technicians", current: 120, optimal: 110, shortage: -10 },
    { skill: "Safety Officers", current: 8, optimal: 12, shortage: 4 },
    { skill: "Supervisors", current: 20, optimal: 25, shortage: 5 },
    { skill: "Skilled Labor", current: 200, optimal: 240, shortage: 40 },
  ];

  const totalShortage = manpowerData.reduce((acc, curr) => acc + Math.max(0, curr.shortage), 0);
  const impactOnDelay = (totalShortage / 500) * 100; // Impact percentage

  const chartData = manpowerData.map(item => ({
    name: item.skill,
    Current: item.current,
    Optimal: item.optimal
  }));

  return (
    <Card className="border-indigo-500/20 bg-indigo-500/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-indigo-600" />
          Manpower Optimization Tool
        </CardTitle>
        <CardDescription>
          Workforce allocation analysis and optimization recommendations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <div className="text-xs text-muted-foreground mb-1">Total Workforce</div>
            <div className="text-2xl font-bold">393</div>
            <div className="text-xs text-green-600 mt-1">Current deployment</div>
          </div>
          
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
            <div className="text-xs text-muted-foreground mb-1">Optimal Workforce</div>
            <div className="text-2xl font-bold">442</div>
            <div className="text-xs text-orange-600 mt-1">Recommended</div>
          </div>

          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <div className="text-xs text-muted-foreground mb-1">Shortage Impact</div>
            <div className="text-2xl font-bold">{impactOnDelay.toFixed(1)}%</div>
            <div className="text-xs text-red-600 mt-1">Delay contribution</div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold mb-3">Current vs Optimal Allocation</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis 
                dataKey="name" 
                tick={{ fontSize: 11 }}
                angle={-15}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="Current" fill="hsl(var(--primary))" />
              <Bar dataKey="Optimal" fill="hsl(var(--secondary))" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          <h4 className="text-sm font-semibold">Critical Shortages</h4>
          {manpowerData
            .filter(item => item.shortage > 0)
            .sort((a, b) => b.shortage - a.shortage)
            .map((item, idx) => (
              <div
                key={idx}
                className="bg-muted/50 rounded-lg p-3 flex items-start justify-between"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <div className="font-semibold text-sm">{item.skill}</div>
                    <div className="text-xs text-muted-foreground">
                      Need {item.shortage} more • Current: {item.current} / Optimal: {item.optimal}
                    </div>
                  </div>
                </div>
                <div className="text-xs font-semibold text-red-600">
                  {((item.shortage / item.optimal) * 100).toFixed(0)}% gap
                </div>
              </div>
            ))}
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <TrendingUp className="h-4 w-4 text-primary" />
            AI-Powered Recommendations
          </div>
          <ul className="space-y-1.5 text-xs text-muted-foreground ml-6 list-disc">
            <li>
              <strong>Priority:</strong> Recruit 40 skilled laborers immediately. Current shortage directly contributes to {((40/500) * delayProbability).toFixed(1)}% of delay risk.
            </li>
            <li>
              <strong>Reallocation:</strong> Transfer 10 excess technicians to engineering support roles with 2-week upskilling program.
            </li>
            <li>
              <strong>Safety Compliance:</strong> Add 4 safety officers to meet regulatory ratios (1:50 workers) and prevent potential shutdowns.
            </li>
            <li>
              <strong>Leadership Gap:</strong> Promote 5 senior technicians to supervisor roles to improve site coordination efficiency.
            </li>
          </ul>
        </div>

        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-xs">
          <div className="font-semibold mb-2">📊 Optimization Impact Forecast:</div>
          <p className="text-muted-foreground">
            Implementing these manpower optimizations can reduce current delay probability from <strong>{delayProbability}%</strong> to 
            approximately <strong>{(delayProbability - impactOnDelay).toFixed(1)}%</strong>, saving an estimated 15-20 days in project timeline.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
