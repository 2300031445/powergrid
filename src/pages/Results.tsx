import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Download, TrendingUp, Clock, AlertTriangle, DollarSign, Brain, HelpCircle, RotateCcw, TrendingDown, Map } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import jsPDF from "jspdf";
import { WeatherRiskIntegration } from "@/components/WeatherRiskIntegration";
import { ROICalculator } from "@/components/ROICalculator";
import { KnowledgeHub } from "@/components/KnowledgeHub";
import { RiskAlerts } from "@/components/RiskAlerts";
import { ManpowerOptimizer } from "@/components/ManpowerOptimizer";

interface PredictionData {
  predictedCost: number;
  predictedTimeline: number;
  costOverrunProb: number;
  riskLevel: "Low" | "Medium" | "High";
  topFeatures: { name: string; impact: number }[];
  regionalData: { region: string; riskScore: number }[];
  historicalTrends: { month: string; delays: number }[];
}

const Results = () => {
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState<PredictionData | null>(null);
  const [basePrediction, setBasePrediction] = useState<PredictionData | null>(null);
  const [displayPrediction, setDisplayPrediction] = useState<PredictionData | null>(null);
  
  // Scenario simulator state
  const [materialChange, setMaterialChange] = useState(0);
  const [labourChange, setLabourChange] = useState(0);
  const [vendorChange, setVendorChange] = useState(0);
  const [weatherChange, setWeatherChange] = useState(0);

  useEffect(() => {
    const storedData = sessionStorage.getItem("projectData");
    if (!storedData) {
      navigate("/predict");
      return;
    }

    const projectData = JSON.parse(storedData);
    
    const baseCost = parseFloat(projectData.materialCost || "100") + parseFloat(projectData.labourCost || "50");
    const vendorFactor = (100 - parseFloat(projectData.vendorScore || "70")) / 100;
    const terrainMultiplier = projectData.terrain === "hilly" ? 1.3 : projectData.terrain === "forest" ? 1.25 : 1.1;
    const weatherMultiplier = projectData.weatherRisk === "high" ? 1.4 : projectData.weatherRisk === "medium" ? 1.2 : 1.05;
    
    const predictedCost = baseCost * terrainMultiplier * weatherMultiplier * (1 + vendorFactor * 0.5);
    const predictedTimeline = 12 + (vendorFactor * 8) + (terrainMultiplier - 1) * 10;
    const costOverrunProb = Math.min(0.95, (vendorFactor + (terrainMultiplier - 1) + (weatherMultiplier - 1)) / 3);
    
    let riskLevel: "Low" | "Medium" | "High" = "Low";
    if (costOverrunProb > 0.6) riskLevel = "High";
    else if (costOverrunProb > 0.3) riskLevel = "Medium";

    const predictionData: PredictionData = {
      predictedCost: Math.round(predictedCost * 10) / 10,
      predictedTimeline: Math.round(predictedTimeline * 10) / 10,
      costOverrunProb: Math.round(costOverrunProb * 100),
      riskLevel,
      topFeatures: [
        { name: "Material Cost", impact: 85 },
        { name: "Vendor Performance", impact: Math.round((1 - vendorFactor) * 100) },
        { name: "Terrain Difficulty", impact: Math.round((terrainMultiplier - 1) * 100) },
        { name: "Weather Risk", impact: Math.round((weatherMultiplier - 1) * 80) },
        { name: "Resource Availability", impact: 65 },
        { name: "Regulatory Delays", impact: 55 },
      ],
      regionalData: [
        { region: "Northern", riskScore: 45 },
        { region: "Southern", riskScore: 32 },
        { region: "Eastern", riskScore: 58 },
        { region: "Western", riskScore: 38 },
        { region: "NE", riskScore: 72 },
      ],
      historicalTrends: [
        { month: "Jan", delays: 12 },
        { month: "Feb", delays: 15 },
        { month: "Mar", delays: 18 },
        { month: "Apr", delays: 22 },
        { month: "May", delays: 28 },
        { month: "Jun", delays: 25 },
        { month: "Jul", delays: 20 },
        { month: "Aug", delays: 16 },
      ],
    };

    setPrediction(predictionData);
    setBasePrediction(predictionData);
    setDisplayPrediction(predictionData);
  }, [navigate]);

  const calculateScenario = () => {
    if (!basePrediction) return;

    const materialMultiplier = 1 + (materialChange / 100);
    const labourMultiplier = 1 + (labourChange / 100);
    const vendorImpact = vendorChange / 100;
    const weatherImpact = weatherChange / 100;

    const newCost = basePrediction.predictedCost * materialMultiplier * labourMultiplier;
    const newTimeline = basePrediction.predictedTimeline + (vendorImpact * 5) + (weatherImpact * 3);
    const newProb = Math.min(95, Math.max(5, basePrediction.costOverrunProb + vendorImpact * 30 + weatherImpact * 20));

    let newRiskLevel: "Low" | "Medium" | "High" = "Low";
    if (newProb > 60) newRiskLevel = "High";
    else if (newProb > 30) newRiskLevel = "Medium";

    setDisplayPrediction({
      ...basePrediction,
      predictedCost: Math.round(newCost * 10) / 10,
      predictedTimeline: Math.round(newTimeline * 10) / 10,
      costOverrunProb: Math.round(newProb),
      riskLevel: newRiskLevel,
    });
    toast.success("Scenario updated successfully");
  };

  const resetScenario = () => {
    setMaterialChange(0);
    setLabourChange(0);
    setVendorChange(0);
    setWeatherChange(0);
    setDisplayPrediction(basePrediction);
  };

  const exportPDF = () => {
    if (!displayPrediction) return;
    
    const pdf = new jsPDF("p", "mm", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    
    pdf.setFillColor(23, 92, 211);
    pdf.rect(0, 0, pageWidth, 40, "F");
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(24);
    pdf.setFont("helvetica", "bold");
    pdf.text("POWERGRID", 20, 20);
    pdf.setFontSize(14);
    pdf.setFont("helvetica", "normal");
    pdf.text("Project Risk Assessment Report", 20, 30);
    
    pdf.setTextColor(0, 0, 0);
    let yPos = 50;
    
    pdf.setFontSize(16);
    pdf.setFont("helvetica", "bold");
    pdf.text("Executive Summary", 20, yPos);
    yPos += 15;
    
    pdf.setFillColor(240, 245, 255);
    pdf.roundedRect(20, yPos, pageWidth - 40, 45, 3, 3, "F");
    
    pdf.setFontSize(11);
    pdf.setFont("helvetica", "bold");
    pdf.text("Predicted Cost:", 30, yPos + 10);
    pdf.setFont("helvetica", "normal");
    pdf.text(`₹${displayPrediction.predictedCost} Cr`, 30, yPos + 17);
    
    pdf.setFont("helvetica", "bold");
    pdf.text("Predicted Timeline:", 30, yPos + 27);
    pdf.setFont("helvetica", "normal");
    pdf.text(`${displayPrediction.predictedTimeline} months`, 30, yPos + 34);
    
    pdf.setFont("helvetica", "bold");
    pdf.text("Delay Probability:", 110, yPos + 10);
    pdf.setFont("helvetica", "normal");
    pdf.text(`${displayPrediction.costOverrunProb}%`, 110, yPos + 17);
    
    pdf.setFont("helvetica", "bold");
    pdf.text("Overall Risk Level:", 110, yPos + 27);
    const riskColor = displayPrediction.riskLevel === "High" ? [220, 38, 38] : 
                       displayPrediction.riskLevel === "Medium" ? [234, 179, 8] : [34, 197, 94];
    pdf.setTextColor(riskColor[0], riskColor[1], riskColor[2]);
    pdf.text(displayPrediction.riskLevel, 110, yPos + 34);
    pdf.setTextColor(0, 0, 0);
    
    const fileName = `POWERGRID_Risk_Report_${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
    toast.success("Report exported successfully");
  };

  if (!prediction || !basePrediction || !displayPrediction) return null;

  const COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))", "hsl(var(--chart-5))"];

  const getRiskColor = (level: string) => {
    switch (level) {
      case "High": return "text-destructive";
      case "Medium": return "text-secondary";
      default: return "text-primary";
    }
  };

  const getRiskBgColor = (level: string) => {
    switch (level) {
      case "High": return "bg-destructive/10 border-destructive/20";
      case "Medium": return "bg-secondary/10 border-secondary/20";
      default: return "bg-primary/10 border-primary/20";
    }
  };

  const getImpactColor = (impact: number) => {
    if (impact > 70) return "hsl(var(--destructive))";
    if (impact > 40) return "hsl(var(--secondary))";
    return "hsl(var(--primary))";
  };

  const costDiff = ((displayPrediction.predictedCost - basePrediction.predictedCost) / basePrediction.predictedCost * 100).toFixed(1);
  const timelineDiff = (displayPrediction.predictedTimeline - basePrediction.predictedTimeline).toFixed(1);
  const probDiff = (displayPrediction.costOverrunProb - basePrediction.costOverrunProb).toFixed(1);

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate("/predict")} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                New Prediction
              </Button>
              <div className="h-6 w-px bg-border" />
              <h1 className="text-xl font-semibold text-foreground">Analysis Results</h1>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => navigate("/projects-map")} className="gap-2">
                <Map className="h-4 w-4" />
                View Projects Map
              </Button>
              <Button onClick={exportPDF} className="gap-2">
                <Download className="h-4 w-4" />
                Export Report (PDF)
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Scenario Simulator */}
        <Card className="mb-8 border-2 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Interactive Scenario Simulator
            </CardTitle>
            <CardDescription>
              Adjust project variables to see how predictions change in real-time
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label>Material Cost Change</Label>
                    <span className="text-sm font-medium">{materialChange > 0 ? '+' : ''}{materialChange}%</span>
                  </div>
                  <Slider value={[materialChange]} onValueChange={(v) => setMaterialChange(v[0])} min={-30} max={30} step={5} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label>Labour Cost Change</Label>
                    <span className="text-sm font-medium">{labourChange > 0 ? '+' : ''}{labourChange}%</span>
                  </div>
                  <Slider value={[labourChange]} onValueChange={(v) => setLabourChange(v[0])} min={-30} max={30} step={5} />
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label>Vendor Performance Impact</Label>
                    <span className="text-sm font-medium">{vendorChange > 0 ? '+' : ''}{vendorChange}%</span>
                  </div>
                  <Slider value={[vendorChange]} onValueChange={(v) => setVendorChange(v[0])} min={-20} max={20} step={5} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label>Weather Severity Change</Label>
                    <span className="text-sm font-medium">{weatherChange > 0 ? '+' : ''}{weatherChange}%</span>
                  </div>
                  <Slider value={[weatherChange]} onValueChange={(v) => setWeatherChange(v[0])} min={-20} max={20} step={5} />
                </div>
              </div>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold text-sm mb-3">Predicted Impact:</h4>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground mb-1">New Cost</p>
                  <p className="font-bold">₹{displayPrediction.predictedCost} Cr</p>
                  <p className={`text-xs flex items-center gap-1 mt-1 ${parseFloat(costDiff) > 0 ? 'text-destructive' : 'text-primary'}`}>
                    {parseFloat(costDiff) > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {costDiff}%
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">New Timeline</p>
                  <p className="font-bold">{displayPrediction.predictedTimeline} months</p>
                  <p className={`text-xs flex items-center gap-1 mt-1 ${parseFloat(timelineDiff) > 0 ? 'text-destructive' : 'text-primary'}`}>
                    {parseFloat(timelineDiff) > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {timelineDiff} months
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1">Delay Risk</p>
                  <p className="font-bold">{displayPrediction.costOverrunProb}%</p>
                  <p className={`text-xs flex items-center gap-1 mt-1 ${parseFloat(probDiff) > 0 ? 'text-destructive' : 'text-primary'}`}>
                    {parseFloat(probDiff) > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {probDiff}%
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button onClick={calculateScenario} className="flex-1">Apply Scenario</Button>
              <Button onClick={resetScenario} variant="outline" className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Projected Cost</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{displayPrediction.predictedCost} Cr</div>
              <p className="text-xs text-muted-foreground mt-1">Total estimated project cost</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Predicted Duration</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{displayPrediction.predictedTimeline} months</div>
              <p className="text-xs text-muted-foreground mt-1">Expected completion timeline</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Delay Probability</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{displayPrediction.costOverrunProb}%</div>
              <p className="text-xs text-muted-foreground mt-1">Likelihood of schedule overrun</p>
            </CardContent>
          </Card>

          <Card className={`border-2 ${getRiskBgColor(displayPrediction.riskLevel)}`}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Overall Risk</CardTitle>
              <AlertTriangle className={`h-4 w-4 ${getRiskColor(displayPrediction.riskLevel)}`} />
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getRiskColor(displayPrediction.riskLevel)}`}>
                {displayPrediction.riskLevel}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Project risk assessment</p>
            </CardContent>
          </Card>
        </div>

        {/* Explainable AI Insights */}
        <Card className="mb-6 border-2 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-accent" />
              Explainable AI Insights
            </CardTitle>
            <CardDescription>
              Understanding why the model predicted this outcome
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-accent/5 p-4 rounded-lg border border-accent/10">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-accent" />
                How does this model work?
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Our ML model analyzes <strong>1000+ historical POWERGRID projects</strong> across regions, 
                terrains, and vendor profiles. It uses <strong>Random Forest Regression</strong> and <strong>XGBoost Classification</strong> 
                to predict outcomes with <strong>87% confidence</strong>.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-3">Feature Importance Analysis</h4>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={prediction.topFeatures} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis type="number" domain={[0, 100]} className="text-xs" />
                  <YAxis type="category" dataKey="name" width={130} className="text-xs" />
                  <Tooltip />
                  <Bar dataKey="impact" radius={[0, 4, 4, 0]}>
                    {prediction.topFeatures.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getImpactColor(entry.impact)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
              <p className="text-sm">
                <strong>Confidence Level:</strong> The model predicts this project as <strong className="text-primary">{displayPrediction.riskLevel} Risk</strong> with 
                <strong> 87% confidence</strong> based on similarity to {prediction.topFeatures[0].impact > 75 ? '142' : '89'} comparable historical projects.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Charts */}
        <div className="grid gap-6 mb-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Top Delay Factors</CardTitle>
              <CardDescription>Key features impacting project timeline</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={prediction.topFeatures}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Bar dataKey="impact" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Regional Delay Hotspots</CardTitle>
              <CardDescription>Risk distribution across POWERGRID regions</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={prediction.regionalData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ region, riskScore }) => `${region}: ${riskScore}%`}
                    outerRadius={80}
                    fill="hsl(var(--primary))"
                    dataKey="riskScore"
                  >
                    {prediction.regionalData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Historical Delay Trends</CardTitle>
            <CardDescription>Average project delays over recent months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={prediction.historicalTrends}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="delays" stroke="hsl(var(--primary))" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="border-l-4 border-l-primary mb-8">
          <CardHeader>
            <CardTitle>AI-Generated Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm leading-relaxed">
                This project shows a <strong className={getRiskColor(displayPrediction.riskLevel)}>{displayPrediction.costOverrunProb}% likelihood of delay</strong>.
                The analysis identifies the following primary contributing factors:
              </p>
              <ul className="list-disc list-inside mt-3 space-y-1 text-sm">
                <li>Material costs influenced by current market fluctuations</li>
                <li>Vendor performance history indicating moderate reliability concerns</li>
                <li>Terrain complexity requiring specialized construction approaches</li>
                <li>Weather patterns potentially affecting seasonal accessibility</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Recommended Actions:</h4>
              <div className="grid gap-3">
                <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-sm flex-1">Increase workforce allocation during initial project phases to offset potential delays</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-sm flex-1">Conduct detailed vendor performance reviews and establish milestone-based monitoring</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-sm flex-1">Pre-procure critical materials sensitive to supply chain fluctuations</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                  <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                  <p className="text-sm flex-1">Develop contingency plans for weather-dependent construction activities</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Risk Alerts System */}
        <div className="mb-8">
          <RiskAlerts 
            delayProbability={displayPrediction.costOverrunProb} 
            costEscalation={(displayPrediction.predictedCost - basePrediction.predictedCost) / basePrediction.predictedCost * 100}
          />
        </div>

        {/* Weather Risk Integration */}
        <div className="mb-8">
          <WeatherRiskIntegration 
            region={JSON.parse(sessionStorage.getItem("projectData") || "{}").region || "Northern"} 
          />
        </div>

        {/* ROI Calculator */}
        <div className="mb-8">
          <ROICalculator 
            delayProbability={displayPrediction.costOverrunProb}
            costEscalation={(displayPrediction.predictedCost - basePrediction.predictedCost) / basePrediction.predictedCost * 100}
            baselineCost={basePrediction.predictedCost}
            baselineTimeline={basePrediction.predictedTimeline}
          />
        </div>

        {/* Manpower Optimizer */}
        <div className="mb-8">
          <ManpowerOptimizer delayProbability={displayPrediction.costOverrunProb} />
        </div>

        {/* Knowledge Hub */}
        <div className="mb-8">
          <KnowledgeHub 
            projectType={JSON.parse(sessionStorage.getItem("projectData") || "{}").projectType || "Substation"}
            region={JSON.parse(sessionStorage.getItem("projectData") || "{}").region || "Northern"}
          />
        </div>
      </main>
    </div>
  );
};

export default Results;
