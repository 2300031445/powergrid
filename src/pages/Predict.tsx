import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Brain } from "lucide-react";
import { toast } from "sonner";

const Predict = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    projectType: "",
    region: "",
    terrain: "",
    materialCost: "",
    labourCost: "",
    vendorScore: "",
    weatherRisk: "",
    resourceAvailability: "",
    regulatoryDelay: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.projectType || !formData.region) {
      toast.error("Please fill in all required fields");
      return;
    }

    // Store form data and navigate to results
    sessionStorage.setItem("projectData", JSON.stringify(formData));
    toast.success("Analyzing project parameters...");
    
    setTimeout(() => {
      navigate("/results");
    }, 1500);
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
              <h1 className="text-xl font-semibold text-foreground">Project Prediction Engine</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">ML-Powered Project Analysis</h2>
            <p className="text-muted-foreground">
              Input project parameters to receive AI-driven predictions for cost, timeline, and risk assessment
            </p>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Project Details</CardTitle>
              <CardDescription>
                Fill in the project parameters for accurate prediction and risk analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="projectType">Project Type *</Label>
                    <Select value={formData.projectType} onValueChange={(value) => setFormData({ ...formData, projectType: value })}>
                      <SelectTrigger id="projectType">
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="substation">Substation</SelectItem>
                        <SelectItem value="overhead">Overhead Transmission Line</SelectItem>
                        <SelectItem value="underground">Underground Cable</SelectItem>
                        <SelectItem value="hvdc">HVDC Transmission</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="region">Region *</Label>
                    <Select value={formData.region} onValueChange={(value) => setFormData({ ...formData, region: value })}>
                      <SelectTrigger id="region">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="north">Northern Region</SelectItem>
                        <SelectItem value="south">Southern Region</SelectItem>
                        <SelectItem value="east">Eastern Region</SelectItem>
                        <SelectItem value="west">Western Region</SelectItem>
                        <SelectItem value="northeast">North-Eastern Region</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="terrain">Terrain Type</Label>
                    <Select value={formData.terrain} onValueChange={(value) => setFormData({ ...formData, terrain: value })}>
                      <SelectTrigger id="terrain">
                        <SelectValue placeholder="Select terrain" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="plain">Plain</SelectItem>
                        <SelectItem value="hilly">Hilly</SelectItem>
                        <SelectItem value="forest">Forest</SelectItem>
                        <SelectItem value="desert">Desert</SelectItem>
                        <SelectItem value="coastal">Coastal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weatherRisk">Weather Risk Factor</Label>
                    <Select value={formData.weatherRisk} onValueChange={(value) => setFormData({ ...formData, weatherRisk: value })}>
                      <SelectTrigger id="weatherRisk">
                        <SelectValue placeholder="Select risk level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (Favorable Conditions)</SelectItem>
                        <SelectItem value="medium">Medium (Seasonal Challenges)</SelectItem>
                        <SelectItem value="high">High (Extreme Weather Zones)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="materialCost">Material Cost (Cr INR)</Label>
                    <Input
                      id="materialCost"
                      type="number"
                      placeholder="e.g., 150"
                      value={formData.materialCost}
                      onChange={(e) => setFormData({ ...formData, materialCost: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="labourCost">Labour Cost (Cr INR)</Label>
                    <Input
                      id="labourCost"
                      type="number"
                      placeholder="e.g., 50"
                      value={formData.labourCost}
                      onChange={(e) => setFormData({ ...formData, labourCost: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="vendorScore">Vendor Performance Score (0-100)</Label>
                    <Input
                      id="vendorScore"
                      type="number"
                      min="0"
                      max="100"
                      placeholder="e.g., 75"
                      value={formData.vendorScore}
                      onChange={(e) => setFormData({ ...formData, vendorScore: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="resourceAvailability">Resource Availability</Label>
                    <Select value={formData.resourceAvailability} onValueChange={(value) => setFormData({ ...formData, resourceAvailability: value })}>
                      <SelectTrigger id="resourceAvailability">
                        <SelectValue placeholder="Select availability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High (Readily Available)</SelectItem>
                        <SelectItem value="medium">Medium (Some Constraints)</SelectItem>
                        <SelectItem value="low">Low (Limited Access)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="regulatoryDelay">Regulatory Delay Risk</Label>
                    <Select value={formData.regulatoryDelay} onValueChange={(value) => setFormData({ ...formData, regulatoryDelay: value })}>
                      <SelectTrigger id="regulatoryDelay">
                        <SelectValue placeholder="Select risk level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (All Clearances in Place)</SelectItem>
                        <SelectItem value="medium">Medium (Minor Pending Approvals)</SelectItem>
                        <SelectItem value="high">High (Major Regulatory Hurdles)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-4">
                  <Button type="button" variant="outline" onClick={() => navigate("/")}>
                    Cancel
                  </Button>
                  <Button type="submit" className="gap-2">
                    <Brain className="h-4 w-4" />
                    Generate Forecast
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Predict;
