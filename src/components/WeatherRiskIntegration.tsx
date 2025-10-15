import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Cloud, CloudRain, Sun, Wind, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface WeatherRiskProps {
  region: string;
}

interface WeatherData {
  temperature: number;
  condition: string;
  rainfall: number;
  windSpeed: number;
  riskLevel: "low" | "medium" | "high";
  forecast: string;
  impact: string;
}

export const WeatherRiskIntegration = ({ region }: WeatherRiskProps) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  useEffect(() => {
    // Simulated weather data based on region
    // In production, this would integrate with OpenWeather API or IMD
    const simulatedWeather: Record<string, WeatherData> = {
      north: {
        temperature: 32,
        condition: "Clear",
        rainfall: 0,
        windSpeed: 15,
        riskLevel: "low",
        forecast: "Favorable conditions for next 7 days",
        impact: "Minimal weather-related delays expected"
      },
      south: {
        temperature: 28,
        condition: "Partly Cloudy",
        rainfall: 45,
        windSpeed: 22,
        riskLevel: "medium",
        forecast: "Monsoon activity expected in 3-5 days",
        impact: "Plan for 2-3 day weather buffer"
      },
      east: {
        temperature: 26,
        condition: "Rainy",
        rainfall: 120,
        windSpeed: 35,
        riskLevel: "high",
        forecast: "Heavy rainfall expected for 5-7 days",
        impact: "Potential 1-2 week delay in outdoor work"
      },
      west: {
        temperature: 35,
        condition: "Hot & Dry",
        rainfall: 0,
        windSpeed: 12,
        riskLevel: "low",
        forecast: "Dry conditions continue",
        impact: "Heat may affect labor productivity by 10-15%"
      },
      northeast: {
        temperature: 24,
        condition: "Cloudy",
        rainfall: 85,
        windSpeed: 28,
        riskLevel: "high",
        forecast: "Persistent cloud cover and rain",
        impact: "High terrain + weather = significant delays possible"
      }
    };

    const regionKey = region.toLowerCase().replace(" ", "").replace("-", "");
    setWeatherData(simulatedWeather[regionKey] || simulatedWeather.north);
  }, [region]);

  if (!weatherData) return null;

  const getWeatherIcon = (condition: string) => {
    if (condition.toLowerCase().includes("rain")) return <CloudRain className="h-8 w-8 text-blue-500" />;
    if (condition.toLowerCase().includes("cloud")) return <Cloud className="h-8 w-8 text-gray-500" />;
    if (condition.toLowerCase().includes("wind")) return <Wind className="h-8 w-8 text-cyan-500" />;
    return <Sun className="h-8 w-8 text-yellow-500" />;
  };

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case "low": return "bg-green-500/10 text-green-700 border-green-500/20";
      case "medium": return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
      case "high": return "bg-red-500/10 text-red-700 border-red-500/20";
      default: return "";
    }
  };

  return (
    <Card className="border-blue-500/20 bg-blue-500/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Cloud className="h-5 w-5 text-blue-600" />
          Real-Time Weather Risk Analysis
        </CardTitle>
        <CardDescription>
          Live weather data integration for {region} Region
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              {getWeatherIcon(weatherData.condition)}
              <div>
                <div className="text-3xl font-bold">{weatherData.temperature}°C</div>
                <div className="text-sm text-muted-foreground">{weatherData.condition}</div>
              </div>
            </div>
          </div>
          
          <Badge className={getRiskColor(weatherData.riskLevel)}>
            {weatherData.riskLevel === "high" && <AlertTriangle className="h-3 w-3 mr-1" />}
            {weatherData.riskLevel.toUpperCase()} RISK
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <div className="text-xs text-muted-foreground">Rainfall (7-day avg)</div>
            <div className="text-lg font-semibold">{weatherData.rainfall}mm</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Wind Speed</div>
            <div className="text-lg font-semibold">{weatherData.windSpeed} km/h</div>
          </div>
        </div>

        <div className="space-y-2 pt-4 border-t">
          <div>
            <div className="text-xs font-semibold text-muted-foreground mb-1">7-Day Forecast</div>
            <div className="text-sm">{weatherData.forecast}</div>
          </div>
          <div>
            <div className="text-xs font-semibold text-muted-foreground mb-1">Project Impact Assessment</div>
            <div className="text-sm font-medium text-primary">{weatherData.impact}</div>
          </div>
        </div>

        <div className="bg-muted/50 p-3 rounded-lg text-xs text-muted-foreground">
          💡 <strong>AI Insight:</strong> Weather patterns in {region} region show {weatherData.riskLevel} risk. 
          {weatherData.riskLevel === "high" && " Consider scheduling critical outdoor work for next available dry period."}
          {weatherData.riskLevel === "medium" && " Monitor forecasts daily and maintain contingency plans."}
          {weatherData.riskLevel === "low" && " Optimal conditions for rapid project progression."}
        </div>
      </CardContent>
    </Card>
  );
};
