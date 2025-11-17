import { DISEASE_DATABASE } from "@shared/schema";

// ML disease detection simulation
// In a production environment, this would integrate with TensorFlow.js or a Python ML service
export interface DetectionResult {
  diseaseName: string;
  confidence: number;
  severity: "low" | "medium" | "high";
  affectedArea?: number;
  plantType?: string;
}

// Simulated ML model that analyzes image and returns disease detection results
export async function detectDisease(imageBuffer: Buffer, filename: string): Promise<DetectionResult> {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // For MVP, we'll use filename-based detection to demonstrate the system
  // In production, this would use actual ML inference
  const lowerFilename = filename.toLowerCase();

  // Detect disease based on filename patterns
  if (lowerFilename.includes("tomato") || lowerFilename.includes("blight")) {
    return {
      diseaseName: "Tomato Late Blight",
      confidence: Math.floor(Math.random() * 15) + 82, // 82-97%
      severity: "high",
      affectedArea: Math.floor(Math.random() * 30) + 40, // 40-70%
      plantType: "Tomato",
    };
  }

  if (lowerFilename.includes("apple") || lowerFilename.includes("scab")) {
    return {
      diseaseName: "Apple Scab",
      confidence: Math.floor(Math.random() * 12) + 85, // 85-97%
      severity: "medium",
      affectedArea: Math.floor(Math.random() * 25) + 25, // 25-50%
      plantType: "Apple",
    };
  }

  if (lowerFilename.includes("corn") || lowerFilename.includes("maize")) {
    return {
      diseaseName: "Northern Corn Leaf Blight",
      confidence: Math.floor(Math.random() * 10) + 88, // 88-98%
      severity: "medium",
      affectedArea: Math.floor(Math.random() * 20) + 30, // 30-50%
      plantType: "Corn",
    };
  }

  if (lowerFilename.includes("healthy")) {
    return {
      diseaseName: "Healthy",
      confidence: Math.floor(Math.random() * 8) + 92, // 92-100%
      severity: "low",
      affectedArea: 0,
      plantType: "Unknown",
    };
  }

  // Random detection for unknown images (simulate real ML inference)
  const diseases = Object.keys(DISEASE_DATABASE);
  const randomDisease = diseases[Math.floor(Math.random() * diseases.length)];
  
  return {
    diseaseName: randomDisease,
    confidence: Math.floor(Math.random() * 20) + 75, // 75-95%
    severity: randomDisease === "Healthy" ? "low" : 
              Math.random() > 0.6 ? "medium" : "high",
    affectedArea: randomDisease === "Healthy" ? 0 : 
                  Math.floor(Math.random() * 40) + 20, // 20-60%
    plantType: randomDisease === "Healthy" ? "Unknown" : 
               randomDisease.split(" ")[0], // Extract plant type from disease name
  };
}
