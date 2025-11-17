import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadZone } from "@/components/upload-zone";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sparkles, Shield, Zap, TrendingUp, Leaf, Upload as UploadIcon } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@assets/generated_images/Agricultural_hero_background_image_ce020998.png";
import tomatoDisease from "@assets/generated_images/Tomato_late_blight_example_db0961a3.png";
import appleDisease from "@assets/generated_images/Apple_scab_disease_example_25c12f6a.png";
import cornDisease from "@assets/generated_images/Corn_leaf_blight_example_4b82d304.png";
import healthyLeaf from "@assets/generated_images/Healthy_leaf_reference_image_557d6165.png";

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const { toast } = useToast();

  const analyzeMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      return apiRequest("POST", "/api/analyze", formData);
    },
    onSuccess: (data: any) => {
      if (data && data.id) {
        setLocation(`/results/${data.id}`);
      } else {
        toast({
          title: "Analysis Failed",
          description: "Invalid response from server. Please try again.",
          variant: "destructive",
        });
      }
    },
    onError: (error: any) => {
      const errorMessage = error?.message || "There was an error analyzing your image. Please try again.";
      toast({
        title: "Analysis Failed",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleAnalyze = () => {
    if (selectedFile) {
      analyzeMutation.mutate(selectedFile);
    }
  };

  const handleSampleClick = (imagePath: string, filename: string) => {
    fetch(imagePath)
      .then(res => res.blob())
      .then(blob => {
        const file = new File([blob], filename, { type: "image/png" });
        setSelectedFile(file);
      });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">PlantCare AI</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-features">
                Features
              </a>
              <a href="#how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-how-it-works">
                How It Works
              </a>
              <a href="#samples" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="link-samples">
                Samples
              </a>
            </nav>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => setLocation("/gallery")}
                data-testid="button-view-gallery"
              >
                Gallery
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Agricultural field"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </div>
        <div className="relative container mx-auto px-4 py-24 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30 mb-6">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">AI-Powered Disease Detection</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Protect Your Crops with
            <br />
            Instant Disease Detection
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Upload a leaf image and get accurate disease identification with confidence scores and expert treatment recommendations in seconds.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => document.getElementById("upload-section")?.scrollIntoView({ behavior: "smooth" })}
              data-testid="button-get-started"
              className="bg-primary text-primary-foreground border border-primary-border"
              aria-label="Get started with disease detection"
            >
              <UploadIcon className="w-5 h-5 mr-2" aria-hidden="true" />
              Get Started
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setLocation("/gallery")}
              className="backdrop-blur-md bg-background/20 text-white border-white/30 hover:bg-background/30"
              data-testid="button-view-demo"
              aria-label="View demo analysis results"
            >
              View Demo Results
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose PlantCare AI</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Advanced AI technology meets agricultural expertise to help you maintain healthier crops.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Instant Analysis</CardTitle>
                <CardDescription>
                  Get disease identification results in seconds with our advanced machine learning models.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>High Accuracy</CardTitle>
                <CardDescription>
                  Our AI models are trained on thousands of plant disease images for reliable detection.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="hover-elevate">
              <CardHeader>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Expert Guidance</CardTitle>
                <CardDescription>
                  Receive detailed treatment recommendations and prevention tips from agricultural experts.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section id="upload-section" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Analyze Your Leaf</h2>
              <p className="text-muted-foreground text-lg">
                Upload a clear image of a plant leaf to get started with disease detection.
              </p>
            </div>
            <UploadZone
              onFileSelect={setSelectedFile}
              selectedFile={selectedFile}
              isAnalyzing={analyzeMutation.isPending}
            />
            {selectedFile && (
              <div className="mt-6 flex justify-center">
                <Button
                  size="lg"
                  onClick={handleAnalyze}
                  disabled={analyzeMutation.isPending}
                  data-testid="button-analyze"
                >
                  {analyzeMutation.isPending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Analyze Image
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sample Images Section */}
      <section id="samples" className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Try Sample Images</h2>
            <p className="text-muted-foreground text-lg">
              Don't have a leaf image? Click on any sample below to test our detection system.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { image: tomatoDisease, name: "Tomato Late Blight", file: "tomato-blight.png" },
              { image: appleDisease, name: "Apple Scab", file: "apple-scab.png" },
              { image: cornDisease, name: "Corn Leaf Blight", file: "corn-blight.png" },
              { image: healthyLeaf, name: "Healthy Leaf", file: "healthy-leaf.png" },
            ].map((sample, index) => (
              <Card
                key={index}
                className="overflow-hidden cursor-pointer hover-elevate active-elevate-2"
                onClick={() => handleSampleClick(sample.image, sample.file)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSampleClick(sample.image, sample.file);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Try sample image: ${sample.name}`}
                data-testid={`card-sample-${index}`}
              >
                <img
                  src={sample.image}
                  alt={sample.name}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-4">
                  <p className="font-medium text-center">{sample.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our AI-powered system makes disease detection simple and accurate.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Upload Image",
                description: "Take a clear photo of the affected leaf and upload it to our platform.",
              },
              {
                step: "2",
                title: "AI Analysis",
                description: "Our machine learning model analyzes the image and identifies potential diseases.",
              },
              {
                step: "3",
                title: "Get Results",
                description: "Receive detailed results with confidence scores and treatment recommendations.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-lg">PlantCare AI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered plant disease detection for healthier crops and better yields.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>How It Works</li>
                <li>Supported Diseases</li>
                <li>Accuracy & Research</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Data Usage</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            <p>© 2024 PlantCare AI. Results are for informational purposes only. Consult agricultural experts for professional advice.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
