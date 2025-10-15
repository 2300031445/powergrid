import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Lightbulb, TrendingDown, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SimilarProject {
  name: string;
  similarity: number;
  outcome: "success" | "challenge";
  keyLearning: string;
  mitigation: string;
}

interface KnowledgeHubProps {
  projectType: string;
  region: string;
}

export const KnowledgeHub = ({ projectType, region }: KnowledgeHubProps) => {
  // Simulated similar projects from historical data
  const similarProjects: SimilarProject[] = [
    {
      name: "400kV Substation - Similar Region (2023)",
      similarity: 87,
      outcome: "success",
      keyLearning: "Early vendor engagement reduced material delays by 35%",
      mitigation: "Established backup vendor network before monsoon season"
    },
    {
      name: "Overhead Transmission - Same Terrain (2022)",
      similarity: 72,
      outcome: "challenge",
      keyLearning: "Underestimated local regulatory approval timeline by 4 months",
      mitigation: "Proactive stakeholder meetings and parallel processing of clearances"
    },
    {
      name: "Underground Cable - Metropolitan Area (2024)",
      similarity: 65,
      outcome: "success",
      keyLearning: "Night-time execution in urban areas prevented 60% of expected delays",
      mitigation: "Coordinated with municipal authorities for traffic management"
    }
  ];

  return (
    <Card className="border-purple-500/20 bg-purple-500/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-purple-600" />
          Knowledge Hub - Learn from Past Projects
        </CardTitle>
        <CardDescription>
          AI-matched similar projects based on type, region, and parameters
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-muted/50 rounded-lg p-3 text-sm">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="h-4 w-4 text-yellow-600" />
            <span className="font-semibold">Why This Matters</span>
          </div>
          <p className="text-xs text-muted-foreground">
            These projects share similar characteristics with your current project. Learning from their successes 
            and challenges can prevent repeated mistakes and accelerate decision-making.
          </p>
        </div>

        <div className="space-y-3">
          {similarProjects.map((project, idx) => (
            <div
              key={idx}
              className="border rounded-lg p-4 hover:border-primary/50 transition-colors bg-card"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="font-semibold text-sm mb-1">{project.name}</h4>
                  <div className="flex items-center gap-2">
                    <Badge variant={project.outcome === "success" ? "default" : "secondary"} className="text-xs">
                      {project.outcome === "success" ? (
                        <><CheckCircle className="h-3 w-3 mr-1" /> Success</>
                      ) : (
                        <><TrendingDown className="h-3 w-3 mr-1" /> Challenge</>
                      )}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {project.similarity}% similar
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="bg-blue-500/10 border border-blue-500/20 rounded p-2">
                  <div className="font-semibold text-blue-700 mb-1">📚 Key Learning</div>
                  <div className="text-muted-foreground">{project.keyLearning}</div>
                </div>
                
                <div className="bg-green-500/10 border border-green-500/20 rounded p-2">
                  <div className="font-semibold text-green-700 mb-1">✅ Mitigation Action Taken</div>
                  <div className="text-muted-foreground">{project.mitigation}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-xs">
          <div className="font-semibold mb-2">🎓 Recommended Actions Based on Historical Data:</div>
          <ul className="space-y-1 text-muted-foreground ml-4 list-disc">
            <li>Engage with backup vendors at least 2 months before monsoon season in {region} region</li>
            <li>Initiate regulatory clearance processes in parallel rather than sequentially</li>
            <li>For {projectType} projects, allocate 15-20% timeline buffer for unforeseen approvals</li>
            <li>Schedule site visits during dry season to avoid weather-related assessment delays</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};
