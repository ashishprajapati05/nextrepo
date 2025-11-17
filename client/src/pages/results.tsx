import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfidenceMeter } from "@/components/confidence-meter";
import { SeverityBadge } from "@/components/severity-badge";
import { TreatmentAccordion } from "@/components/treatment-accordion";
import { ThemeToggle } from "@/components/theme-toggle";
import { ArrowLeft, Leaf, AlertCircle, Info, Lightbulb } from "lucide-react";
import { DISEASE_DATABASE, type Analysis } from "@shared/schema";

export default function Results() {
  const { id } = useParams();
  const [, setLocation] = useLocation();

  const { data: analysis, isLoading } = useQuery<Analysis>({
    queryKey: ["/api/analyses", id],
    enabled: !!id,
  });

  const disease = analysis ? DISEASE_DATABASE[analysis.diseaseName] : null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
              <Skeleton className="h-8 w-32" />
              <ThemeToggle />
            </div>
          </div>
        </header>
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-96 w-full mb-8" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  if (!analysis || !disease) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Analysis Not Found</CardTitle>
            <CardDescription>
              The requested analysis could not be found.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setLocation("/")} data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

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
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Results Overview */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Image Preview */}
            <Card className="overflow-hidden">
              <img
                src={analysis.imageUrl}
                alt="Analyzed leaf"
                className="w-full h-96 object-cover"
                data-testid="img-analyzed"
              />
            </Card>

            {/* Analysis Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-2xl mb-2" data-testid="text-disease-name">
                        {analysis.diseaseName}
                      </CardTitle>
                      <CardDescription className="text-base">
                        Analyzed on {new Date(analysis.analyzedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit"
                        })}
                      </CardDescription>
                    </div>
                    <SeverityBadge severity={analysis.severity as "low" | "medium" | "high"} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ConfidenceMeter confidence={analysis.confidence} />
                  
                  {analysis.affectedArea && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Affected Area</span>
                        <span className="text-lg font-semibold" data-testid="text-affected-area">
                          {analysis.affectedArea}%
                        </span>
                      </div>
                    </div>
                  )}

                  {analysis.plantType && (
                    <div className="flex items-center gap-2 text-sm">
                      <Leaf className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Plant Type:</span>
                      <span className="font-medium" data-testid="text-plant-type">{analysis.plantType}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Disease Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-primary" />
                <CardTitle>About This Disease</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {disease.description}
              </p>
              
              <div className="mb-6">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Common Symptoms
                </h4>
                <ul className="space-y-2">
                  {disease.symptoms.map((symptom, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Affected Plants</h4>
                <div className="flex flex-wrap gap-2">
                  {disease.affectedPlants.map((plant, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-muted rounded-full text-sm"
                      data-testid={`badge-plant-${index}`}
                    >
                      {plant}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Treatment Recommendations */}
          {disease.treatmentSteps.length > 0 && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-primary" />
                  <CardTitle>Treatment Recommendations</CardTitle>
                </div>
                <CardDescription>
                  Follow these steps to treat and manage the disease effectively.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TreatmentAccordion treatments={disease.treatmentSteps} />
              </CardContent>
            </Card>
          )}

          {/* Prevention Tips */}
          {disease.preventionTips.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Prevention Tips</CardTitle>
                <CardDescription>
                  Best practices to prevent future occurrences.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {disease.preventionTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">{index + 1}</span>
                      </div>
                      <span className="text-muted-foreground">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          <Separator />

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center">
            <Button onClick={() => setLocation("/")} data-testid="button-analyze-another">
              Analyze Another Image
            </Button>
            <Button variant="outline" onClick={() => setLocation("/gallery")} data-testid="button-view-history">
              View Analysis History
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
