import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight, BarChart3, Brain, TrendingUp, Shield, Zap } from "lucide-react";
import heroImage from "@/assets/hero-grid.jpg";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="../../../public/favicon.ico" alt="logo" className="h-8 w-8" />
              <div>
                <h1 className="text-xl font-bold text-foreground">POWERGRID</h1>
                <p className="text-xs text-muted-foreground">Project Intelligence Platform</p>
              </div>
            </div>
            <Button onClick={() => navigate("/predict")} className="gap-2">
              Launch Model
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a1929] via-[#1a2332] to-[#0f1419]">
        <div className="absolute inset-0 opacity-40" 
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 165, 0, 0.15) 0%, transparent 50%),
                            radial-gradient(circle at 80% 80%, rgba(34, 139, 230, 0.15) 0%, transparent 50%),
                            radial-gradient(circle at 40% 20%, rgba(255, 200, 87, 0.1) 0%, transparent 40%)`,
          }}
        />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-3 py-1 text-xs font-medium bg-primary/20 text-white rounded-full border border-primary/30 backdrop-blur-sm">
                  Maharatna PSU • Central Transmission Utility
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-white">
                Empowering Precision in{" "}
                <span className="bg-gradient-to-r from-orange-400 to-orange-300 bg-clip-text text-transparent">
                  Project Planning
                </span>
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed font-medium">
                for a Stronger, Smarter Grid
              </p>
              <div className="h-1 w-20 bg-gradient-to-r from-orange-500 to-orange-300 rounded-full shadow-lg shadow-orange-500/50" />
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-blue-500/20 rounded-2xl blur-3xl" />
              <img
                src={heroImage}
                alt="Power transmission infrastructure across India"
                className="relative rounded-2xl shadow-2xl w-full h-[400px] object-cover border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-foreground">The National Mission</h2>
              <div className="h-1 w-16 bg-primary mx-auto rounded-full" />
            </div>
            
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p className="text-center leading-relaxed text-lg">
                Across India, POWERGRID executes hundreds of critical transmission projects — from substations 
                and overhead lines to underground cables — forming the backbone of the national electricity grid.
              </p>
              
              <p className="text-center leading-relaxed text-lg">
                Every delay or cost overrun affects not only finances but also the nation's power reliability 
                and development timelines.
              </p>
              
              <p className="text-center leading-relaxed text-lg font-medium text-foreground">
                To ensure timely completion and cost efficiency, we've built an intelligent system that predicts 
                project risks using data, analytics, and machine learning.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 p-8 rounded-xl border border-primary/20">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-foreground">Protecting Against Fraud & Scams</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Identifies suspicious vendor patterns, unrealistic cost estimates, and inflated quotations before contracts are signed. 
                      ML models flag high-risk vendors based on historical performance, helping officials make data-backed decisions and 
                      preventing fraudulent practices that drain public funds.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-secondary/10 p-8 rounded-xl border border-secondary/20">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-foreground">Massive Time Savings</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      What used to take weeks of manual analysis now happens in seconds. Project managers get instant risk assessments, 
                      eliminating endless spreadsheet reviews and reducing planning cycles from months to days. This accelerates 
                      decision-making and ensures India's power infrastructure stays ahead of schedule.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500/5 to-green-500/10 p-8 rounded-xl border border-green-500/20">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-foreground">Preventive Guidance & Early Warnings</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Instead of reacting to delays, the system provides preventive recommendations before problems occur. 
                      AI suggests optimal resource allocation, identifies weather-related risks months in advance, and recommends 
                      vendor performance improvements — reducing delays by up to 40% based on predictive analytics.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500/5 to-blue-500/10 p-8 rounded-xl border border-blue-500/20">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-foreground">Solving Existing Challenges</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Tackles the root problems government officials face: unpredictable vendor reliability, material price volatility, 
                      and lack of visibility into multi-region projects. The platform consolidates scattered data into one intelligent 
                      dashboard, making complex infrastructure management simple and transparent.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold text-foreground">Intelligence-Driven Project Management</h2>
              <p className="text-lg text-muted-foreground">
                Transform project data into actionable insights
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">ML Predictions</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced machine learning models forecast cost overruns and timeline delays before they occur
                </p>
              </div>

              <div className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BarChart3 className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Risk Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Identify and visualize risk hotspots across regions, vendors, and project parameters
                </p>
              </div>

              <div className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Actionable Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Receive AI-generated recommendations to mitigate risks and optimize resource allocation
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-primary to-secondary p-1 rounded-2xl">
              <div className="bg-card rounded-xl p-8 text-center space-y-6">
                <Shield className="h-16 w-16 text-primary mx-auto" />
                <h3 className="text-2xl font-bold">Predict. Visualize. Execute.</h3>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  This platform transforms project data into actionable insights — highlighting where, when, 
                  and why delays or escalations might occur. Make informed decisions backed by data science.
                </p>
                <Button size="lg" onClick={() => navigate("/predict")} className="gap-2 shadow-lg">
                  Launch ML Model
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t bg-muted/30 py-8">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              © 2025 POWERGRID Corporation of India Limited • Maharatna Public Sector Undertaking
            </p>
            <p className="text-xs text-muted-foreground">
              AI-powered foresight ensuring India's power infrastructure stays on schedule and on budget
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
