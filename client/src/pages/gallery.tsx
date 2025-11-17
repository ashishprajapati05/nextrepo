import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { SeverityBadge } from "@/components/severity-badge";
import { ThemeToggle } from "@/components/theme-toggle";
import { ArrowLeft, Leaf, Calendar, TrendingUp } from "lucide-react";
import type { Analysis } from "@shared/schema";

export default function Gallery() {
  const [, setLocation] = useLocation();

  const { data: analyses, isLoading } = useQuery<Analysis[]>({
    queryKey: ["/api/analyses"],
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => setLocation("/")}
                data-testid="button-back"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-xl">PlantCare AI</span>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Analysis History</h1>
            <p className="text-muted-foreground text-lg">
              Review all your previous plant disease analyses.
            </p>
          </div>

          {/* Stats Overview */}
          {analyses && analyses.length > 0 && (
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Analyses</p>
                      <p className="text-2xl font-bold" data-testid="text-total-analyses">
                        {analyses.length}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Leaf className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Avg. Confidence</p>
                      <p className="text-2xl font-bold" data-testid="text-avg-confidence">
                        {Math.round(analyses.reduce((sum, a) => sum + a.confidence, 0) / analyses.length)}%
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-chart-1/10 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-chart-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Latest Scan</p>
                      <p className="text-sm font-bold" data-testid="text-latest-scan">
                        {new Date(analyses[0].analyzedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-chart-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <Skeleton className="h-48 w-full" />
                  <CardContent className="p-4">
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && (!analyses || analyses.length === 0) && (
            <Card className="max-w-md mx-auto">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No Analyses Yet</h3>
                <p className="text-muted-foreground mb-6">
                  Start analyzing leaf images to build your disease detection history.
                </p>
                <Button onClick={() => setLocation("/")} data-testid="button-start-analyzing">
                  Start Analyzing
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Gallery Grid */}
          {!isLoading && analyses && analyses.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {analyses.map((analysis) => (
                <Card
                  key={analysis.id}
                  className="overflow-hidden cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => setLocation(`/results/${analysis.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLocation(`/results/${analysis.id}`);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View ${analysis.diseaseName} analysis with ${analysis.confidence}% confidence`}
                  data-testid={`card-analysis-${analysis.id}`}
                >
                  <div className="relative">
                    <img
                      src={analysis.imageUrl}
                      alt={analysis.diseaseName}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <SeverityBadge severity={analysis.severity as "low" | "medium" | "high"} />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <p className="text-white font-semibold text-lg">{analysis.diseaseName}</p>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Confidence</span>
                      <span className="text-sm font-bold text-primary">
                        {analysis.confidence}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" aria-hidden="true" />
                      {new Date(analysis.analyzedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
