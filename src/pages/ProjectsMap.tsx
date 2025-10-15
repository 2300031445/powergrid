import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MapPin, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface Project {
  id: string;
  name: string;
  region: string;
  lat: number;
  lng: number;
  status: "on-track" | "at-risk" | "delayed";
  delayProbability: number;
  costEscalation: number;
  type: string;
}

const ProjectsMap = () => {
  const navigate = useNavigate();
  
  // Sample project data - in production this would come from your database
  const [projects] = useState<Project[]>([
    { id: "1", name: "Mumbai-Pune 400kV Line", region: "Western", lat: 19.0760, lng: 72.8777, status: "on-track", delayProbability: 15, costEscalation: 5, type: "Overhead Transmission" },
    { id: "2", name: "Delhi-Jaipur Substation", region: "Northern", lat: 28.7041, lng: 77.1025, status: "at-risk", delayProbability: 65, costEscalation: 18, type: "Substation" },
    { id: "3", name: "Kolkata HVDC Terminal", region: "Eastern", lat: 22.5726, lng: 88.3639, status: "delayed", delayProbability: 85, costEscalation: 32, type: "HVDC Transmission" },
    { id: "4", name: "Chennai Underground Cable", region: "Southern", lat: 13.0827, lng: 80.2707, status: "on-track", delayProbability: 22, costEscalation: 8, type: "Underground Cable" },
    { id: "5", name: "Guwahati Transmission Hub", region: "North-Eastern", lat: 26.1445, lng: 91.7362, status: "at-risk", delayProbability: 58, costEscalation: 25, type: "Substation" },
    { id: "6", name: "Bengaluru Smart Grid", region: "Southern", lat: 12.9716, lng: 77.5946, status: "on-track", delayProbability: 18, costEscalation: 6, type: "Overhead Transmission" },
    { id: "7", name: "Hyderabad 765kV Corridor", region: "Southern", lat: 17.3850, lng: 78.4867, status: "at-risk", delayProbability: 72, costEscalation: 28, type: "HVDC Transmission" },
    { id: "8", name: "Ahmedabad Solar Integration", region: "Western", lat: 23.0225, lng: 72.5714, status: "on-track", delayProbability: 12, costEscalation: 3, type: "Substation" },
  ]);

  const [selectedRegion, setSelectedRegion] = useState<string>("all");

  const filteredProjects = selectedRegion === "all" 
    ? projects 
    : projects.filter(p => p.region.toLowerCase() === selectedRegion);

  const getStatusColor = (status: string) => {
    switch(status) {
      case "on-track": return "bg-green-500";
      case "at-risk": return "bg-yellow-500";
      case "delayed": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case "on-track": return <CheckCircle className="h-4 w-4" />;
      case "at-risk": return <AlertTriangle className="h-4 w-4" />;
      case "delayed": return <Clock className="h-4 w-4" />;
      default: return null;
    }
  };

  const regionStats = {
    total: projects.length,
    onTrack: projects.filter(p => p.status === "on-track").length,
    atRisk: projects.filter(p => p.status === "at-risk").length,
    delayed: projects.filter(p => p.status === "delayed").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
              <div className="h-6 w-px bg-border" />
              <h1 className="text-xl font-semibold text-foreground">Geo-Spatial Project Intelligence</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{regionStats.total}</div>
            </CardContent>
          </Card>
          
          <Card className="border-green-500/20 bg-green-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                On Track
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{regionStats.onTrack}</div>
            </CardContent>
          </Card>

          <Card className="border-yellow-500/20 bg-yellow-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
                At Risk
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-yellow-600">{regionStats.atRisk}</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>India Project Distribution Map</CardTitle>
                <CardDescription>Visual representation of all POWERGRID projects across regions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative h-[600px] bg-muted/30 rounded-lg overflow-hidden border">
                  <svg viewBox="0 0 800 900" className="w-full h-full">
                    {/* Simplified India Map Outline */}
                    <path
                      d="M 400 100 L 450 150 L 500 200 L 550 300 L 600 400 L 620 500 L 600 600 L 550 700 L 500 750 L 450 780 L 400 800 L 350 780 L 300 750 L 250 700 L 200 600 L 180 500 L 200 400 L 250 300 L 300 200 L 350 150 Z"
                      fill="hsl(var(--muted))"
                      stroke="hsl(var(--border))"
                      strokeWidth="2"
                      opacity="0.3"
                    />
                    
                    {/* Plot projects as circles */}
                    {filteredProjects.map((project, idx) => {
                      const x = 200 + (project.lng - 68) * 5;
                      const y = 100 + (35 - project.lat) * 20;
                      
                      return (
                        <g key={project.id}>
                          <circle
                            cx={x}
                            cy={y}
                            r={project.delayProbability > 60 ? 16 : project.delayProbability > 30 ? 12 : 10}
                            className={`${getStatusColor(project.status)} cursor-pointer hover:opacity-80 transition-opacity`}
                            opacity="0.8"
                          />
                          <text
                            x={x}
                            y={y + 30}
                            textAnchor="middle"
                            className="text-xs fill-foreground font-medium"
                          >
                            {project.region}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  
                  <div className="absolute top-4 right-4 bg-card p-3 rounded-lg border shadow-lg">
                    <div className="text-xs font-semibold mb-2">Risk Level</div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-green-500" />
                        <span className="text-xs">On Track (&lt;30%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-yellow-500" />
                        <span className="text-xs">At Risk (30-70%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-red-500" />
                        <span className="text-xs">Delayed (&gt;70%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Filter by Region</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {["all", "northern", "southern", "eastern", "western", "north-eastern"].map(region => (
                  <Button
                    key={region}
                    variant={selectedRegion === region ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => setSelectedRegion(region)}
                  >
                    {region === "all" ? "All Regions" : region.charAt(0).toUpperCase() + region.slice(1)}
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project List</CardTitle>
                <CardDescription>Click to view details</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {filteredProjects.map(project => (
                    <div
                      key={project.id}
                      className="p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <h4 className="font-semibold text-sm">{project.name}</h4>
                        </div>
                        <Badge variant={project.status === "on-track" ? "default" : "destructive"} className="gap-1">
                          {getStatusIcon(project.status)}
                          {project.status.replace("-", " ")}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground space-y-1 ml-6">
                        <div>Type: {project.type}</div>
                        <div>Delay Risk: {project.delayProbability}%</div>
                        <div>Cost Escalation: {project.costEscalation}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectsMap;
